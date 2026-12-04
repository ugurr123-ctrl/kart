import { useEffect, useRef, useState } from 'react';
import { BottomNav, type MainTab } from './components/BottomNav';
import { TopBar } from './components/TopBar';
import { CLASSIC_CARDS, CLASSIC_DECK_ID, DECK_IDS, DECKS, FOLLOW_UPS, SAMPLE_SIZE, PREMIUM_PLAYTEST_UNLOCK, isPremiumDeck, getCardById, type QuestionCard, type DeckId, type Language } from './data/cards';
import {
  createNewSession,
  formatCardCounter,
  getRoundCounts,
  goToPreviousCard,
  hasResumableProgress,
  recordDecisionAndAdvance,
  type GameSession,
} from './game/gameLogic';
import {
  loadGameSession,
  loadLanguage,
  loadRecentDeck,
  saveRecentDeck,
  loadSavedCardIds,
  saveGameSession,
  saveLanguage,
  saveSavedCardIds,
} from './game/storage';
import { TRANSLATIONS } from './i18n/translations';
import { DeckDetailScreen } from './screens/DeckDetailScreen';
import { ExploreScreen } from './screens/ExploreScreen';
import { HomeScreen } from './screens/HomeScreen';
import { PlayScreen } from './screens/PlayScreen';
import { SavedScreen } from './screens/SavedScreen';
import { SummaryScreen } from './screens/SummaryScreen';

type Screen = MainTab | 'deck-detail' | 'play' | 'summary' | 'premium' | 'choose-route' | ExtraScreen;

type FollowChoice = {id:string; due:number; done:boolean};
const QUICK_CARDS = [2,4,8,12,15,29,33].map(number=>CLASSIC_CARDS[number-1]);
const FOLLOW_KEY = '33deep.classicFollow.v1';
function loadFollow(): FollowChoice | null {
  try {
    const f = JSON.parse(window.localStorage.getItem(FOLLOW_KEY) || 'null') as FollowChoice | null;
    return f && FOLLOW_UPS[f.id] && Number.isInteger(f.due) && f.due>=4 && f.due<33 && typeof f.done==='boolean' ? f : null;
  } catch { return null; }
}

export default function App() {
  const [routeStory,setRouteStory]=useState<'evening'|'train'>('evening');
  const [language, setLanguage] = useState<Language>(() => loadLanguage());
  const [savedCardIds, setSavedCardIds] = useState<string[]>(() => loadSavedCardIds());
  const [deckId, setDeckId] = useState<DeckId>(CLASSIC_DECK_ID);
  const [recentDeck, setRecentDeck] = useState<DeckId>(loadRecentDeck);
  const [sessions, setSessions] = useState<Record<DeckId, GameSession | null>>(() => ({
    [CLASSIC_DECK_ID]: loadGameSession(CLASSIC_DECK_ID),
    'first-impressions': loadGameSession('first-impressions'),
    'among-friends': loadGameSession('among-friends'),
    'after-hours': loadGameSession('after-hours'),
    'what-if': loadGameSession('what-if'),
    'ask-boyfriend': loadGameSession('ask-boyfriend'),
    'ask-girlfriend': loadGameSession('ask-girlfriend'),
  }));
  const [sampleSession, setSample] = useState<GameSession | null>(null);
  const [quick, setQuick] = useState(false);
  const demo = isPremiumDeck(deckId) && !PREMIUM_PLAYTEST_UNLOCK;
  const session = (demo || quick) ? sampleSession : sessions[deckId];
  const [continuation, setContinuation] = useState<FollowChoice | null>(loadFollow);
  const followDialog = useRef<HTMLDialogElement>(null);
  const shareDialog = useRef<HTMLDialogElement>(null);
  const [shareCard, setShareCard] = useState<QuestionCard | null>(null);
  const [shareFile, setShareFile] = useState<File | null>(null);
  const [shareImage, setShareImage] = useState('');
  const [shareUrl, setShareUrl] = useState('');
  useEffect(() => {
    if(!shareFile) {setShareUrl('');return;}
    const address=URL.createObjectURL(shareFile);
    setShareUrl(address);
    return () => URL.revokeObjectURL(address);
  }, [shareFile]);
  const [shareNote, setShareNote] = useState('');
  const deck = DECKS[deckId];
  const [showIntro, setShowIntro] = useState(() => {
    try { return !window.localStorage.getItem('33deep.playIntro.v1'); } catch { return true; }
  });
  const setSession = (next: GameSession | null | ((prev: GameSession | null) => GameSession | null)) => {
    if (demo || quick) { setSample(next); return; }
    setSessions(prev => ({...prev, [deckId]: typeof next === 'function' ? next(prev[deckId]) : next}));
  };
  const [screen, setScreen] = useState<Screen>('home');
  const [detailReturnTab, setDetailReturnTab] = useState<MainTab>('home');
  const [cardDirection, setCardDirection] = useState<1 | -1>(1);

  const restartDialog = useRef<HTMLDialogElement>(null);
  const cancelRestartButton = useRef<HTMLButtonElement>(null);
  const t = TRANSLATIONS[language];
  const restartCopy = language === 'tr'
    ? { title: 'Turu baştan başlat?', description: 'Mevcut turdaki ilerlemen silinecek. Kaydettiğin kartlar kalacak.', cancel: 'Vazgeç', confirm: 'Baştan başla' }
    : { title: 'Restart the round?', description: 'Your current progress will be lost. Your saved cards will stay.', cancel: 'Cancel', confirm: 'Restart' };

  // Sync language preference and document lang attribute
  useEffect(() => {
    saveLanguage(language);
    document.documentElement.lang = language;
  }, [language]);

  // Sync bookmarked card IDs to browser storage
  useEffect(() => {
    saveSavedCardIds(savedCardIds);
  }, [savedCardIds]);

  // Sync in-progress game session to browser storage
  useEffect(() => {
    for (const id of DECK_IDS) saveGameSession(sessions[id], id);
  }, [sessions]);
  useEffect(() => { saveRecentDeck(recentDeck); }, [recentDeck]);
  const homeResumeId = [recentDeck, ...DECK_IDS].find(id => (PREMIUM_PLAYTEST_UNLOCK || !isPremiumDeck(id)) && hasResumableProgress(sessions[id]));
  const homeResume = homeResumeId ? sessions[homeResumeId] : null;
  const deckCopy = { ...t, detail: {...t.detail, deckName: deck.title[language]}, summary: {...t.summary, kicker: deck.title[language] + ' · 33/33'} };

  const fullSession = sessions[deckId];
  const resumableCounter = !demo && hasResumableProgress(fullSession)
    ? formatCardCounter(fullSession.currentIndex)
    : null;

  const handleOpenDeckDetail = (fromTab: MainTab, id: DeckId = CLASSIC_DECK_ID) => {
    setDeckId(id);
    setQuick(false);
    setSample(null);
    setDetailReturnTab(fromTab);
    setScreen('deck-detail');
  };

  const handleStartQuick = () => {
    setDeckId(CLASSIC_DECK_ID);
    setQuick(true);
    setSample(createNewSession(CLASSIC_DECK_ID));
    setCardDirection(1);
    setScreen('play');
  };
  const handleOpenFullAfterQuick = () => {
    setQuick(false);
    setSample(null);
    setScreen('deck-detail');
  };
  const handleStartNewGame = () => {
    setCardDirection(1);
    if (!demo) setRecentDeck(deckId);
    if (deckId === CLASSIC_DECK_ID) setContinuation(null);
    setSession(createNewSession(deckId));
    setScreen('play');
  };

  const handleRequestNewGame = () => {
    if (demo || !hasResumableProgress(session)) {
      handleStartNewGame();
      return;
    }
    const dialog = restartDialog.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      cancelRestartButton.current?.focus();
    }
  };

  const handleResumeFromHome = () => {
    if (!homeResumeId) return;
    setDeckId(homeResumeId);
    setRecentDeck(homeResumeId);
    setCardDirection(1);
    setScreen('play');
  };
  const handleResumeGame = () => {
    if (hasResumableProgress(session)) {
      setRecentDeck(deckId);
      setCardDirection(1);
      setScreen('play');
    } else {
      handleStartNewGame();
    }
  };

  const handleToggleSaveCard = (cardId: string) => {
    setSavedCardIds((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [cardId, ...prev]
    );
  };

  const handleRemoveSavedCard = (cardId: string) => {
    setSavedCardIds((prev) => prev.filter((id) => id !== cardId));
  };

  const handleDecision = (decision: 'talked' | 'skipped') => {
    setCardDirection(1);
    if (showIntro) {
      setShowIntro(false);
      try { window.localStorage.setItem('33deep.playIntro.v1','1'); } catch {}
    }
    const active = session ?? createNewSession(deckId);
    if(quick){
      const choice = QUICK_CARDS[active.currentIndex];
      if(!choice || active.isComplete)return;
      const finished=active.currentIndex===QUICK_CARDS.length-1;
      setSample({...active,currentIndex:finished?active.currentIndex:active.currentIndex+1,decisions:{...active.decisions,[choice.id]:decision},isComplete:finished});
      if(finished)setScreen('summary');
      return;
    }
    if (deckId===CLASSIC_DECK_ID && !continuation?.done && continuation?.id===deck.cards[active.currentIndex]?.id && decision==='skipped') setContinuation(null);
    if (demo && active.currentIndex===SAMPLE_SIZE-1) { setScreen('premium'); return; }
    const next = recordDecisionAndAdvance(active, decision);
    setSession(next);
    if (next.isComplete) {
      setScreen('summary');
    }
  };

  const handlePreviousCard = () => {
    setCardDirection(-1);
    setSession((prev) => {
      if (!prev) return prev;
      return goToPreviousCard(prev);
    });
  };

  const handleExitPlay = () => {
    if(quick){handleOpenFullAfterQuick();return;}
    setScreen(demo?'deck-detail':'home');
  };

  const handleBackHomeFromSummary = () => {
    if(quick){setQuick(false);setSample(null);setScreen('home');return;}
    setSession(null);
    if (deckId===CLASSIC_DECK_ID) setContinuation(null);
    setScreen('home');
  };

  const activeSession = session ?? createNewSession(deckId);
  const cardList = quick ? QUICK_CARDS : deck.cards;
  const activeCard = cardList[activeSession.currentIndex] ?? cardList[0];
  const isCurrentCardSaved = savedCardIds.includes(activeCard.id);

  const followsNow = !quick && screen==='play' && deckId===CLASSIC_DECK_ID && !!continuation && !continuation.done && activeSession.currentIndex>=continuation.due;
  useEffect(() => {
    try { if(continuation) window.localStorage.setItem(FOLLOW_KEY,JSON.stringify(continuation)); else window.localStorage.removeItem(FOLLOW_KEY); } catch {}
  }, [continuation]);
  useEffect(() => { if(followsNow && followDialog.current && !followDialog.current.open) followDialog.current.showModal(); }, [followsNow]);
  const finishFollow = () => setContinuation(f => f ? {...f,done:true} : f);
  const tr = language==='tr';
  const openShare = (card: QuestionCard) => {
    setShareCard(card);setShareFile(null);setShareImage('');setShareNote('');
    if(shareDialog.current && !shareDialog.current.open)shareDialog.current.showModal();
    try {
      const image = makeShareImage(card.text[language],language);
      setShareImage(image.toDataURL('image/png'));
      image.toBlob(blob=>{ if(blob) setShareFile(new File([blob],'33-deep-'+card.id+'.png',{type:'image/png'})); }, 'image/png');
    } catch { setShareNote(tr?'Görsel oluşturulamadı. Soruyu metin olarak kopyalayabilirsin.':'Could not make an image. You can still copy the question.'); }
  };
  const sendShare = async () => {
    if(!shareFile)return;
    try {
      if(navigator.canShare?.({files:[shareFile]})) { await navigator.share({files:[shareFile],title:'33 DEEP.'}); return; }
    } catch(e) { if(e instanceof DOMException && e.name==='AbortError')return; }
    const a=document.createElement('a');a.href=shareUrl||shareImage;a.download=shareFile.name;
    document.body.appendChild(a);a.click();a.remove();
    setShareNote(tr?'İndirme açılmazsa önizleme görseline basılı tutup kaydet.':'If the download does not open, press and hold the preview to save it.');
  };
  const copyShare = async () => {
    if(!shareCard)return;
    try { await navigator.clipboard.writeText(shareCard.text[language]);setShareNote(tr?'Soru kopyalandı.':'Question copied.'); }
    catch {setShareNote(tr?'Bu önizleme kopyalamaya izin vermiyor; soru metnini seçebilirsin.':'Copy is blocked in this preview; you can select the question text.');}
  };
  const isMainTabScreen = screen === 'home' || screen === 'explore' || screen === 'saved';

  return (
    <div className="flex h-[100dvh] w-full justify-center overflow-hidden bg-cream sm:bg-cream-desk">
      <div className="relative flex h-[100dvh] w-full max-w-[430px] flex-col overflow-hidden bg-cream sm:border-x sm:border-hairline">
        {screen === 'choose-route' ? (
          <ChooseConversation story={routeStory} language={language} onChangeLanguage={setLanguage} onExit={()=>setScreen('stories')} />
        ) : screen==='guess'||screen==='table'||screen==='stories' ? (
          <ExtraMode key={screen} mode={screen} language={language} onChangeLanguage={setLanguage} onExit={()=>setScreen('explore')} onPickStory={(story)=>{setRouteStory(story);setScreen('choose-route');}} />
        ) : screen === 'play' ? (
          <PlayScreen
            card={activeCard}
            currentIndex={activeSession.currentIndex}
            direction={cardDirection}
            showIntro={showIntro}
            total={quick?QUICK_CARDS.length:demo?SAMPLE_SIZE:33}
            canFollow={!quick && deckId===CLASSIC_DECK_ID && !!FOLLOW_UPS[activeCard.id] && !continuation}
            followPending={!quick && continuation?.id===activeCard.id && !continuation.done}
            onFollow={() => setContinuation({id:activeCard.id,due:activeSession.currentIndex+4,done:false})}
            onShare={() => openShare(activeCard)}
            isSaved={isCurrentCardSaved}
            language={language}
            t={t}
            onChangeLanguage={setLanguage}
            onExit={handleExitPlay}
            onToggleSave={handleToggleSaveCard}
            onBack={handlePreviousCard}
            onSkip={() => handleDecision('skipped')}
            onNext={() => handleDecision('talked')}
          />
        ) : screen === 'premium' ? (
          <>
            <TopBar language={language} onChangeLanguage={setLanguage} backButton={{label:t.detail.backLabel,onClick:()=>setScreen('explore')}} />
            <PremiumPreview language={language} onBack={()=>setScreen('explore')} />
          </>
        ) : screen === 'summary' ? (
          <SummaryScreen
            counts={getRoundCounts(activeSession.decisions, deckId)}
            language={language}
            t={quick?{...deckCopy,summary:{...deckCopy.summary,kicker:tr?'7 Kartlık Hızlı Tur · 07/07':'7-Card Quick Round · 07/07',playAgain:tr?'33 kartlık tura geç':'Open the 33-card round'}}:deckCopy}
            onChangeLanguage={setLanguage}
            onPlayAgain={quick?handleOpenFullAfterQuick:handleStartNewGame}
            onBackHome={handleBackHomeFromSummary}
          />
        ) : screen === 'deck-detail' ? (
          <>
            <TopBar
              language={language}
              onChangeLanguage={setLanguage}
              backButton={{
                label: t.detail.backLabel,
                onClick: () => setScreen(detailReturnTab),
              }}
            />
            <DeckDetailScreen
              t={deckCopy}
              deck={deck}
              language={language}
              premium={demo}
              onStartQuick={deckId===CLASSIC_DECK_ID?handleStartQuick:undefined}
              resumableCounter={resumableCounter}
              onStartNewGame={handleRequestNewGame}
              onResumeGame={handleResumeGame}
            />
          </>
        ) : (
          <>
            <TopBar
              language={language}
              onChangeLanguage={setLanguage}
              onBrandClick={() => setScreen('home')}
            />

            {screen === 'home' ? (
              <HomeScreen
                t={t}
                resumableCounter={homeResume ? formatCardCounter(homeResume.currentIndex) : null}
                resumeDeckName={homeResumeId ? DECKS[homeResumeId].title[language] : undefined}
                onOpenDeck={() => handleOpenDeckDetail('home')}
                onResumeRound={handleResumeFromHome}
              />
            ) : screen === 'explore' ? (
              <ExploreScreen
                t={t}
                language={language}
                onOpenDeck={(id) => handleOpenDeckDetail('explore',id)}
                onOpenRoute={()=>setScreen('stories')}
                onOpenGuess={()=>setScreen('guess')}
                onOpenTable={()=>setScreen('table')}
              />
            ) : (
              <SavedScreen
                savedCardIds={savedCardIds}
                language={language}
                t={t}
                onRemoveCard={handleRemoveSavedCard}
                onOpenDeck={() => handleOpenDeckDetail('saved')}
              />
            )}

            {isMainTabScreen ? (
              <BottomNav
                activeTab={screen}
                onSelectTab={setScreen}
                savedCount={savedCardIds.length}
                t={t}
              />
            ) : null}
          </>
        )}
        <dialog ref={followDialog} onClose={finishFollow} aria-labelledby="follow-title" className="m-auto max-h-[88dvh] w-[calc(100%-32px)] max-w-[350px] overflow-y-auto rounded-[24px] border border-hairline bg-cream p-5 text-ink shadow-xl backdrop:bg-ink/35">
          <h2 id="follow-title" className="text-xl font-extrabold text-cherry">{tr?'Cevabın Devamı':'Back to the Conversation'}</h2>
          {continuation && <>
            <p className="mt-3 text-xs leading-relaxed text-ink-muted">{getCardById(continuation.id)?.text[language]}</p>
            <p className="mt-2 text-lg font-bold leading-snug">{FOLLOW_UPS[continuation.id]?.[language]}</p>
          </>}
          <p className="mt-3 text-xs text-ink-muted">{tr?'Önceki cevabı veren kişi veya masadan isteyen yanıtlayabilir.':'The original speaker or anyone at the table can answer.'}</p>
          <div className="mt-4 flex gap-2">
            <button type="button" className="min-h-11 flex-1 rounded-xl border border-hairline px-2 text-sm font-bold" onClick={()=>followDialog.current?.close()}>{tr?'Bu sefer pas':'Skip follow-up'}</button>
            <button type="button" className="min-h-11 flex-1 rounded-xl bg-cherry px-2 text-sm font-bold text-white" onClick={()=>followDialog.current?.close()}>{tr?'Tura dön':'Back to the round'}</button>
          </div>
        </dialog>
        <dialog ref={shareDialog} aria-labelledby="share-title" className="m-auto max-h-[92dvh] w-[calc(100%-32px)] max-w-[350px] overflow-y-auto rounded-[24px] border border-hairline bg-cream p-4 text-ink shadow-xl backdrop:bg-ink/35">
          <h2 id="share-title" className="text-lg font-extrabold">{tr?'Soru kartını paylaş':'Share this question card'}</h2>
          <p className="mt-1 text-xs text-ink-muted">{tr?'Yalnızca soru paylaşılır, cevap değil.':'Only the question is shared, not any answer.'}</p>
          {shareImage && <img data-testid="share-card-image" src={shareImage} alt={shareCard?.text[language]} className="mx-auto mt-3 h-auto max-h-[45dvh] rounded-xl object-contain" />}
          {shareUrl && <a href={shareUrl} target="_blank" rel="noopener noreferrer" className="mt-1 flex min-h-11 items-center justify-center text-xs font-bold text-cherry underline">{tr?'Görseli tam boy aç':'Open full-size image'}</a>}
          <p className="mt-2 text-center text-xs leading-relaxed text-ink-muted">{shareCard?.text[language]}</p>
          <button type="button" disabled={!shareFile} className="mt-3 min-h-11 w-full rounded-xl bg-cherry px-3 text-sm font-bold text-white disabled:opacity-45" onClick={()=>void sendShare()}>{tr?'Görseli paylaş / indir':'Share / download image'}</button>
          <div className="mt-1 grid grid-cols-2 gap-1">
            <button type="button" className="min-h-11 rounded-xl text-xs font-bold" onClick={()=>void copyShare()}>{tr?'Soruyu kopyala':'Copy question'}</button>
            <button type="button" className="min-h-11 rounded-xl text-xs font-bold" onClick={()=>shareDialog.current?.close()}>{tr?'Kapat':'Close'}</button>
          </div>
          {shareNote && <p role="status" className="mt-1 text-xs text-ink-muted">{shareNote}</p>}
        </dialog>
        <dialog
          ref={restartDialog}
          aria-labelledby="restart-title"
          aria-describedby="restart-description"
          className="m-auto w-[calc(100%-32px)] max-w-[340px] rounded-[24px] border border-hairline bg-cream p-5 text-ink shadow-xl backdrop:bg-ink/35"
        >
          <h2 id="restart-title" className="text-xl font-extrabold">{restartCopy.title}</h2>
          <p id="restart-description" className="mt-2 text-sm leading-relaxed">{restartCopy.description}</p>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <button ref={cancelRestartButton} type="button" className="min-h-11 rounded-full border border-hairline px-3 text-sm font-bold" onClick={() => restartDialog.current?.close()}>{restartCopy.cancel}</button>
            <button type="button" className="min-h-11 rounded-full bg-[#B52D50] px-3 text-sm font-bold text-white" onClick={() => { restartDialog.current?.close(); handleStartNewGame(); }}>{restartCopy.confirm}</button>
          </div>
        </dialog>
      </div>
    </div>
  );
}

function PremiumPreview({language,onBack}:{language:Language;onBack:()=>void}) {
  const tr=language==='tr';
  return <main className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-6 py-5 text-ink">
    <p className="text-xs font-bold tracking-wide text-cherry">33 DEEP PREMIUM</p>
    <h1 className="mt-2 text-[26px] font-extrabold leading-tight">{tr?'Tadım bitti. Sohbet bitmedi.':'The preview is over. Keep talking.'}</h1>
    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{tr?'Arkadaş Arası, Gece Sohbeti ve diğer Premium destelerin tam sürümü. Reklamsız oyun.':'Full access to Among Friends, After Hours, and other Premium decks. No ads.'}</p>
    <div className="mt-4 space-y-2">
      <div className="rounded-2xl border border-hairline bg-cream-card p-3"><p className="font-extrabold">{tr?'29 TL / ay':'TRY 29 / month'}</p><p className="text-xs text-ink-muted">{tr?'Aylık tahsil edilir.':'Billed monthly.'}</p></div>
      <div className="rounded-2xl border border-powder bg-powder-soft p-3"><p className="font-extrabold">{tr?'199 TL / yıl':'TRY 199 / year'}</p><p className="text-xs text-ink-muted">{tr?'Yıllık tahsil edilir · Aylık plana göre %43 daha uygun':'Billed yearly · 43% less than paying monthly for 12 months'}</p></div>
    </div>
    <p className="mt-4 text-xs leading-relaxed text-ink-muted">{tr?'Türkiye için hedef fiyatlar. Bu önizlemede satın alma kapalı ve ücret alınmaz.':'Target prices for Türkiye. Purchases are disabled in this preview and there is no charge.'}</p>
    <button type="button" onClick={onBack} className="mt-4 min-h-11 w-full rounded-xl bg-cherry px-3 text-sm font-bold text-white">{tr?'Destelere dön':'Back to decks'}</button>
  </main>;
}
function makeShareImage(question:string, language:Language):HTMLCanvasElement {
  const c=document.createElement('canvas');c.width=1080;c.height=1920;
  const ctx=c.getContext('2d');if(!ctx)throw new Error('Canvas unavailable');
  const pill=(x:number,y:number,w:number,h:number,r:number,color:string)=>{ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();};
  ctx.fillStyle='#FFF8F4';ctx.fillRect(0,0,c.width,c.height);
  pill(70,260,940,1380,90,'#F4CED7');pill(105,300,870,1300,70,'#FFFCFA');
  pill(488,364,104,104,30,'#B52D50');
  ctx.strokeStyle='#F4CED7';ctx.lineWidth=6;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(545,386);ctx.quadraticCurveTo(532,402,526,422);ctx.stroke();
  ctx.beginPath();ctx.moveTo(545,386);ctx.quadraticCurveTo(556,404,559,426);ctx.stroke();
  ctx.fillStyle='#F4CED7';ctx.beginPath();ctx.moveTo(545,386);ctx.quadraticCurveTo(558,381,568,390);ctx.quadraticCurveTo(556,396,545,386);ctx.fill();
  ctx.fillStyle='#FFF8F4';ctx.beginPath();ctx.arc(522,435,16,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(558,440,15,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#F4CED7';ctx.beginPath();ctx.arc(517,430,3.5,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(553,435,3.2,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#B52D50';ctx.textAlign='center';ctx.font='800 58px system-ui, sans-serif';ctx.fillText('33 DEEP.',540,540);
  ctx.font='700 32px system-ui, sans-serif';ctx.fillText(language==='tr'?'BİR SOHBET KARTI':'A CONVERSATION CARD',540,618);
  let size=74;let lines:string[]=[];
  for(;size>=34;size-=4){
    ctx.font='700 '+size+'px system-ui, sans-serif';lines=[];let line='';
    for(const word of question.split(/\s+/)){
      const joined=line?line+' '+word:word;
      if(line && ctx.measureText(joined).width>700){lines.push(line);line=word;}else line=joined;
    }
    if(line)lines.push(line);
    if(lines.length*size*1.25<=660 && lines.every(line=>ctx.measureText(line).width<=700))break;
  }
  const lineHeight=size*1.25;ctx.fillStyle='#30242A';lines.forEach((line,i)=>ctx.fillText(line,540,965-(lines.length-1)*lineHeight/2+i*lineHeight));
  ctx.font='600 34px system-ui, sans-serif';ctx.fillStyle='#B52D50';ctx.fillText(language==='tr'?'Sohbet biraz derine insin.':'Take the conversation deeper.',540,1450);
  return c;
}


type RoutePair = Readonly<Record<Language,string>>;
type BranchChoice = 0 | 1;
const pair = (tr:string,en:string):RoutePair=>({tr,en});
const ROUTE_VARIANTS = [
  {story: pair('Buluşma yeri kapalı. Biriniz “Burada kalalım”, diğeriniz “Başka yere gidelim” desin. İkiniz de birer gerekçe uydurun.','Your meeting spot is closed. One of you says “Let’s stay here,” the other “Let’s go somewhere else.” Make up one reason each.'), deep: pair('Bir yeri özel yapanın mekân değil, yanındakiler olduğunu en çok ne zaman fark edersin?','When do you notice most that it’s the company, not the place, that makes somewhere special?')},
  {story: pair('Bir misafir akşamın tek kuralını bilmiyor. Biriniz ev sahibi, diğeriniz misafir olsun. İlk cümlenizi kendi gözünüzden söyleyin.','A guest doesn’t know the evening’s one rule. Play the host and the guest. Each say the first thing you’d say from that side.'), deep: pair('Bir kural ne zaman insanlara alan açar, ne zaman onları sıkıştırır?','When does a rule give people room, and when does it box them in?')},
  {story: pair('Rehber sizi çoğu kişinin fark etmeden geçtiği küçük bir avluya götürüyor. Biriniz rehber olup orayı neden seçtiğini söylesin; diğeriniz ilk neyi fark ettiğini anlatsın.','The guide takes you to a tiny courtyard most people walk past. One of you plays the guide and explains the choice; the other says what they noticed first.'), deep: pair('Birinin önerisine açık olmakla kararı ona bırakmak arasındaki çizgi senin için nerede?','Where’s the line for you between being open to someone’s suggestion and letting them decide for you?')},
  {story: pair('Bir köşeden müzik geliyor, diğerinde sıcak bir ışık var. Biriniz müziğe, diğeriniz ışığa doğru gitmek istiyor. İkiniz de nedenini anlatın.','There’s music around one corner and warm light around the other. One of you wants to follow the music, the other the light. Why?'), deep: pair('Bir grupla karar verirken fikrini değiştirmeyi sana ne kolaylaştırır?','What makes it easier for you to change your mind when deciding with a group?')},
] as const;
const ROUTE_FIRST = [pair('Planlı','Planned'),pair('Spontane','Spontaneous')] as const;
const ROUTE_SECOND = [[pair('Mekân','The place'),pair('Kural','The rule')],[pair('Rehberi takip et','Follow their lead'),pair('Kendi yolunu çiz','Find your own way')]] as const;

const TRAIN_FIRST=[pair('Trene bin','Board the train'),pair('Peronda kal','Stay on the platform')] as const;
const TRAIN_SECOND=[[pair('Zarfı teslim et','Deliver the letter'),pair('Pencereden izle','Watch from the window')],[pair('Telefonu aç','Answer the phone'),pair('Çıkışa yürü','Walk to the exit')]] as const;
const TRAIN_VARIANTS=[
  {story:pair('Zarfı uzattığınız kişi kendi el yazısını tanıyor ama mektubu yıllardır görmemiş. Okumadan önce “Biraz burada oturur musunuz?” diyor.','The person recognizes their own handwriting but hasn’t seen the letter in years. Before opening it they ask, “Will you sit here with me a minute?”'),deep:pair('Birine eşlik etmek için hikâyesini bilmek gerekir mi?','Do you need to know someone’s story to be there for them?'),end:pair('Kompartımandan inerken birlikte geçirdiğiniz o sessiz dakikadan geriye ne kalsın isterdiniz?','As you leave the carriage, what would you want to remember about the quiet minute you shared?')},
  {story:pair('Tren yavaşlıyor. Pencerede hareket eden görüntüler değil, bir evin balkonunda sabit duran iki sandalye dikkatinizi çekiyor.','The train slows down. What catches your eye isn’t the moving scenery, but two chairs sitting still on a balcony.'),deep:pair('Hayatın hızlandığında hangi küçük şey sana burada olduğunu hatırlatır?','When life speeds up, what small thing brings you back to the present?'),end:pair('Sabah hatırlamak için biletin arkasına hangi ayrıntıyı yazardınız?','What detail would you write on the back of the ticket to remember in the morning?')},
  {story:pair('Arayan kişi istasyonu tarif etmenizi istiyor. Yıllar önce orada beklemiş ve tarifinizle bir anıyı tamamlamaya çalışıyor.','The caller asks you to describe the station. They waited there years ago and are using your description to fill in a memory.'),deep:pair('İki kişinin aynı yeri farklı hatırlaması sana ne düşündürür?','What does it make you think when two people remember the same place differently?'),end:pair('Telefon kapanmadan önce o kişiye istasyonla ilgili tek bir ayrıntı daha verseniz, ne söylerdiniz?','Before hanging up, what one more detail about the station would you tell them?')},
  {story:pair('Çıkışta gece çorbacısı hâlâ açık. Kapıda “Bugünlük bu kadar” yazıyor ama içeride iki kişilik yer var.','The late-night soup shop by the exit is still lit. The door says “That’s it for today,” but there’s room for two inside.'),deep:pair('Başta hayal kırıklığı gibi gelen bir değişiklik sana en son ne zaman iyi bir şey açtı?','When did a change that first felt disappointing last open up something good for you?'),end:pair('O gece evin yolunu bulmak yerine sana iyi gelen şeyi bulmuş olsan, o ne olurdu?','If that night you found something good for you rather than finding your way home, what would it be?')}
];

function ChooseConversation({language,onChangeLanguage,onExit,story}:{language:Language;onChangeLanguage:(value:Language)=>void;onExit:()=>void;story:"evening"|"train"}) {
  const [at,setAt]=useState(0);
  const [first,setFirst]=useState<BranchChoice>(0);
  const [second,setSecond]=useState<BranchChoice>(0);
  const [countdown,setCountdown]=useState<number|null>(null);
  const main=useRef<HTMLElement>(null);
  const tr=language==='tr';
  const train=story==="train";
  const firstOptions=train?TRAIN_FIRST:ROUTE_FIRST;
  const secondOptions=train?TRAIN_SECOND:ROUTE_SECOND;
  const variant=(train?TRAIN_VARIANTS:ROUTE_VARIANTS)[first*2+second];
  const chosen = at===1 || at===3;
  const options=at===1 ? firstOptions : secondOptions[first];
  const step=at+1;
  const go=(index:number)=>{setCountdown(null);setAt(index);};
  useEffect(()=>{if(countdown===null || countdown<=0 || at!==0)return; const alarm=window.setTimeout(()=>setCountdown(countdown-1),1000);return ()=>window.clearTimeout(alarm);},[countdown,at]);
  useEffect(()=>{main.current?.scrollTo({top:0});},[at]);
  const choice=(value:BranchChoice)=>{
    if(at===1){if(first!==value)setSecond(0);setFirst(value);go(2);}
    else if(at===3){setSecond(value);go(4);}
  };
  const labels=train?[pair('Son Tren','The Last Train'),pair('Peronda karar','A platform decision'),pair('İki Kişi, Tek Plan','Two People, One Plan'),pair('Bir seçim daha','One more choice'),pair('Hikâyenin Ters Yüzü','The Other Side of the Story'),pair('Biraz derine in','Go a little deeper'),pair('Son durak','Last stop')]:[pair('Aynı Anda','At the Same Time'),pair('Akşam nasıl başlasın?','How should the evening start?'),pair('İki Kişi, Tek Plan','Two People, One Plan'),first===0?pair('Neyi öne çıkaralım?','What should take the lead?'):pair('Yol ayrımı','A Fork in the Road'),pair('Hikâyenin Ters Yüzü','The Other Side of the Story'),pair('Biraz derine in','Go a little deeper'),pair('Burada kalsın','One Thing to Keep')];
  const text=train?[pair('İki gönüllü aynı anda cevaplasın: Hayalî bir gece yolculuğunda çantanızda mutlaka ne olurdu?','Two volunteers answer at the same time: What would you always pack for an imaginary overnight trip?'),pair('Son tren geliyor. Nereye gittiğini biliyorsunuz ama bu gece illa orada olmanız gerekmiyor. Ne yaparsınız?','The last train is coming. You know where it goes, but you don’t have to be there tonight. What do you do?'),first===0?pair('Biriniz bir koltuk seçsin, diğeriniz koltukta bulduğunuz zarfın üstündeki tek kelimeyi uydursun.','One person picks a seat. The other invents the one word written on the letter you find there.'):pair('Biriniz perondan duyulan bir ses seçsin, diğeriniz nereden geldiğini hayal etsin.','One person chooses a sound on the platform. The other imagines where it comes from.'),first===0?pair('Zarfın sahibi bir sonraki vagonda olabilir. Ne yapmak istersiniz?','The letter’s owner might be in the next carriage. What do you want to do?'):pair('Duvar telefonu çalıyor, çıkış kapısı hâlâ açık. Neyi seçersiniz?','A wall phone is ringing and the exit is still open. Which do you choose?'),variant.story,variant.deep,TRAIN_VARIANTS[first*2+second].end]:[pair('İki gönüllü seçin. 3, 2, 1… Aynı anda tek kelimeyle söyleyin: Güzel bir akşamın tek şartı ne? Sonra nedenini anlatın.','Pick two volunteers. Count down from three, then answer at the same time in one word: What makes a great evening? Tell each other why.'),pair('Önceden bir plan mı yapalım, yoksa nereye varacağını yolda mı görelim?','Shall we make a plan, or see where the evening takes us?'),first===0?pair('Biriniz buluşma yerini seçsin. Diğeriniz o akşamın tek kuralını eklesin. İlk seçimi değiştirmek yok.','One of you picks where to meet. The other adds one rule for the evening. Keep the first choice.'):pair('Biriniz kapıdan çıkınca ne tarafa yürüyeceğinizi seçsin. Diğeriniz yol üstünde sizi neyin durduracağını söylesin.','One of you picks which way to walk when you step outside. The other decides what would make you stop along the way.'),first===0?pair('Bu hikâyeyi mekân mı şekillendirsin, koyduğunuz kural mı?','Should the place shape this story, or should your rule?'):pair('Bir yabancı “Mahallenin en güzel köşesini göstereyim” diyor. Ne yaparsınız?','A stranger says “Want to see the best spot in the neighborhood?” What do you do?'),variant.story,variant.deep,pair('Bu hayalî akşamdan gerçek hayata tek bir fikir taşısan hangisi olurdu?','If you could bring one idea from this imaginary evening into real life, what would you take?')];
  const cherry='min-h-11 rounded-xl bg-cherry px-3 py-2 text-sm font-bold text-white';
  const soft='min-h-11 rounded-xl border border-hairline bg-cream-card px-3 py-2 text-sm font-bold text-ink';
  const restart=()=>{setFirst(0);setSecond(0);go(0);};
  return <div className="flex h-full min-h-0 flex-col bg-cream">
    <TopBar language={language} onChangeLanguage={onChangeLanguage} backButton={{label:tr?'Hikâyelere dön':'Back to stories',onClick:onExit}} centerContent={<span className="text-center text-[13px] font-extrabold text-ink">{train?(tr?'Son Tren':'The Last Train'):(tr?'Sohbeti Sen Seç':'Choose the Conversation')}</span>}/>
    {at<7?<>
      <div className="shrink-0 px-5 pb-1">
        <p data-testid="route-counter" className="mb-1 text-right text-xs font-bold tabular-nums text-cherry" aria-live="polite">{'0'+step}/07</p>
        <div role="progressbar" aria-label={tr?'Tur ilerlemesi':'Round progress'} aria-valuemin={1} aria-valuemax={7} aria-valuenow={step} className="grid grid-cols-7 gap-1">{Array.from({length:7},(_,i)=><span key={i} className={'h-[3px] rounded-full '+(i<step?'bg-cherry':'bg-powder')}/>)}</div>
      </div>
      <main ref={main} className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-5 py-4">
        <article aria-live="polite" className="mx-auto w-full max-w-[365px] rounded-[26px] border border-hairline bg-cream-card p-5 text-ink">
          {at>=2 && <p className="mb-3 text-xs font-bold text-cherry" data-testid="route-path">{firstOptions[first][language]}{at>=4?' · '+secondOptions[first][second][language]:''}</p>}
          <h1 className="text-xl font-extrabold leading-tight">{labels[at][language]}</h1>
          <p data-testid="route-question" className="mt-3 text-[18px] font-semibold leading-snug">{text[at][language]}</p>
          {at===0 && <div className="mt-4">
            <p className="mb-3 text-xs text-ink-muted">{tr?'İsteyen cevap verir, isteyen pas geçer. Ses kaydedilmez.':'Answer if you want to, or pass. No audio is recorded.'}</p>
            {countdown===null ? <button type="button" className={soft} onClick={()=>setCountdown(3)}>{tr?'3-2-1’i başlat':'Start countdown'}</button> : <p role="status" className="text-xl font-extrabold text-cherry">{countdown>0?countdown:(tr?'Şimdi!':'Go!')}</p>}
          </div>}
        </article>
      </main>
      <footer className="shrink-0 px-5 pt-1 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        {chosen ? <div className="flex flex-col gap-1.5">
          <div className="grid grid-cols-2 gap-2">{options.map((o,i)=><button type="button" key={o.en} className={cherry} onClick={()=>choice(i===0?0:1)}>{o[language]}</button>)}</div>
          <div className="grid grid-cols-[auto_1fr] gap-2"><button type="button" className={soft} onClick={()=>go(at-1)}>{tr?'Geri':'Back'}</button><button type="button" className={soft} onClick={()=>choice(Math.random()<0.5?0:1)}>{tr?'Sen seç, 33 DEEP':'Pick for us, 33 DEEP'}</button></div>
        </div> : <div className="grid grid-cols-[auto_auto_1fr] gap-2">
          <button type="button" className={soft+' disabled:opacity-40'} disabled={at===0} onClick={()=>go(at-1)}>{tr?'Geri':'Back'}</button>
          <button type="button" className={soft} onClick={()=>go(at+1)}>{tr?'Pas':'Pass'}</button>
          <button type="button" className={cherry} onClick={()=>go(at+1)}>{at===6?(tr?'Turu bitir':'Finish round'):(tr?'Sonraki':'Next')}</button>
        </div>}
      </footer>
    </>:<main className="no-scrollbar flex min-h-0 flex-1 flex-col justify-center gap-4 overflow-y-auto px-6 py-5 text-ink">
      <p className="text-xs font-extrabold text-cherry">07/07 · {firstOptions[first][language]} · {secondOptions[first][second][language]}</p>
      <h1 className="text-2xl font-extrabold">{tr?'Bu yol burada bitti.':'You reached the end of this route.'}</h1>
      <p className="text-sm text-ink-muted">{tr?'Hikâyeyi başka seçimlerle yeniden oynayabilirsiniz.':'Play the story again with different choices.'}</p>
      <button type="button" className={cherry} onClick={restart}>{tr?'Başka yol dene':'Try another route'}</button>
      <button type="button" className={soft} onClick={onExit}>{tr?'Hikâyelere dön':'Back to stories'}</button>
    </main>}
  </div>;
}

type ExtraScreen='guess'|'table'|'stories';
type ModeProps={language:Language;onChangeLanguage:(value:Language)=>void;onExit:()=>void};
const actionMain='min-h-11 rounded-xl bg-cherry px-3 py-2 text-sm font-bold text-white';
const actionSoft='min-h-11 rounded-xl border border-hairline bg-cream-card px-3 py-2 text-sm font-bold text-ink';
function ModeShell({language,onChangeLanguage,onExit,title,children}:{title:string;children:import('react').ReactNode}&ModeProps){
 return <div className="flex h-full min-h-0 flex-col bg-cream"><TopBar language={language} onChangeLanguage={onChangeLanguage} backButton={{label:language==='tr'?'Geri dön':'Go back',onClick:onExit}} centerContent={<span className="px-1 text-center text-xs font-extrabold text-ink">{title}</span>}/>{children}</div>;
}
const GUESS=[
 [pair('Plansız bir cumarteside ne yapmayı seçerdim?','What would I choose to do on a Saturday with no plans?'),pair('Beni o plana yakıştıran neydi?','What made that plan sound like me?')],
 [pair('Yeni bir yerde önce hangi ayrıntıyı fark ederdim?','What detail would I notice first in a new place?'),pair('Beni daha önce neyi fark ederken gördün?','What have you seen me notice before?')],
 [pair('Birlikte bir şey öğrenmeye başlasak ilk hangi uğraşı önerirdim?','If we learned something together, what would I suggest trying first?'),pair('Cevabımın hangi kısmı seni şaşırttı?','What about my answer surprised you?')],
 [pair('Komik bir anımızı anlatsam hangi ayrıntıda gülerdim?','If I told a funny story about us, which detail would make me laugh?'),pair('Sen o anı hangi ayrıntısıyla hatırlıyorsun?','What detail do you remember from that moment?')],
 [pair('Bir plan değişirse bana ilk ne iyi gelir?','When a plan changes, what helps me first?'),pair('Bunun doğru olduğunu düşündüren bir an var mı?','Is there a moment that made you think that?')],
 [pair('Bana zaman ayırdığını en çok hangi küçük hareketten anlardım?','What small gesture would tell me you’re making time for me?'),pair('İkimize de doğal gelen bir yol ne olabilir?','What could feel natural for both of us?')],
 [pair('Bu akşamı hatırlamak istesem aklımda en çok ne kalırdı?','If I wanted to remember tonight, what would stick with me most?'),pair('Birbirimiz hakkında hangi yeni ayrıntıyı öğrendik?','What new detail did we learn about each other?')]
] as const;
const TABLE_GROUP=[
 pair('Bu masaya bir ortak tema şarkısı seçsek önerin ne olurdu?','If this group had a theme song, what would you suggest?'),
 pair('Bir dakikalık bir ortak gelenek uydursak ilk adımı ne olurdu?','If we made up a one-minute group tradition, what would its first step be?'),
 pair('Herkes bu masaya bir küçük beceri getirse sen hangisini getirirdin?','If everyone brought one little skill to the table, what would you bring?'),
 pair('Bir grup sohbetine katılmanı kolaylaştıran küçük bir şey ne?','What small thing makes it easier for you to join a group conversation?'),
 pair('Kalabalık bir ortamda biriyle gerçekten tanıştığını hangi anda anlarsın?','When do you feel you’ve really met someone in a crowded room?'),
 pair('Bir grupta kendin gibi kalabilmek için neye ihtiyaç duyarsın?','What helps you still feel like yourself in a group?'),
 pair('Bir masadan kalkarken yanında taşımak istediğin türden his nedir?','What feeling would you like to take with you when you leave the table?')
] as const;
type TableDepth='light'|'mixed'|'deep';
const TABLE_IDS:Record<TableDepth,readonly number[]>={light:[2,3,4,5,7,8,11],mixed:[2,8,12,15,22,27,29],deep:[23,25,27,28,29,31,32]};
function selectTable(group:boolean,depth:TableDepth):readonly RoutePair[]{
 const base=TABLE_IDS[depth].map(n=>CLASSIC_CARDS[n-1].text);
 if(!group)return base;
 if(depth==='light')return [TABLE_GROUP[0],TABLE_GROUP[1],base[2],TABLE_GROUP[2],base[4],base[5],base[6]];
 if(depth==='mixed')return [TABLE_GROUP[0],base[1],TABLE_GROUP[3],base[3],TABLE_GROUP[4],base[5],TABLE_GROUP[5]];
 return [base[0],TABLE_GROUP[5],base[2],base[3],base[4],TABLE_GROUP[6],base[6]];
}
function ExtraMode({mode,onPickStory,...props}:{mode:ExtraScreen;onPickStory:(story:'evening'|'train')=>void}&ModeProps){
 const {language,onExit}=props,tr=language==='tr';
 const l=(trText:string,enText:string)=>tr?trText:enText;
 const guessing=mode==='guess';
 const title=guessing?l('Beni Nasıl Tanıyorsun?','How Do You See Me?'):mode==='table'?l('Bu Masaya Uygun','For This Table'):l('Sohbeti Sen Seç','Choose the Conversation');
 const [at,setAt]=useState(-1);
 const [revealed,setRevealed]=useState(false);
 const [group,setGroup]=useState(false);
 const [depth,setDepth]=useState<TableDepth>('light');
 const [questions,setQuestions]=useState<readonly RoutePair[]>([]);
 const [passed,setPassed]=useState<Record<number,boolean>>({});
 const go=(index:number)=>{setRevealed(false);setAt(index);};
 const start=()=>{if(!guessing)setQuestions(selectTable(group,depth));setPassed({});go(0);};
 const next=(skip:boolean)=>{setPassed(old=>({...old,[at]:skip}));go(at+1);};
 const shell='no-scrollbar min-h-0 flex-1 overflow-y-auto px-5 py-4';
 const panel='rounded-[26px] border border-hairline bg-cream-card p-5 text-ink';
 const badge='mb-2 block text-xs font-bold text-cherry';
 const finish=at===7;
 return <ModeShell {...props} title={title}>
 {mode==='stories'?<main className={shell}><h1 className="mb-2 text-2xl font-extrabold text-ink">{l('Hikâyeni seç','Choose your story')}</h1><p className="mb-4 text-sm text-ink-muted">{l('İki seçim, dört farklı yol.','Two choices, four different paths.')}</p><div className="grid gap-3">
 <button type="button" className={panel+' text-left'} onClick={()=>onPickStory('evening')}><span className={badge}>01 · {l('7 kart','7 cards')}</span><span className="block font-extrabold">{l('Plansız Bir Akşam','An Evening Without a Plan')}</span><span className="mt-1 block text-sm text-ink-muted">{l('Plan yapın ya da kapıyı açıp akşamın sizi götürdüğü yere gidin.','Make a plan or walk out the door and follow the evening wherever it goes.')}</span></button>
 <button type="button" className={panel+' text-left'} onClick={()=>onPickStory('train')}><span className={badge}>02 · {l('7 kart','7 cards')}</span><span className="block font-extrabold">{l('Son Tren','The Last Train')}</span><span className="mt-1 block text-sm text-ink-muted">{l('Son tren geliyor. Biner misiniz, peronda mı kalırsınız?','The last train is coming. Board it or stay on the platform?')}</span></button>
 </div></main>:at<0?<main className={shell}><article className={panel}>
 <span className={badge}>{l('7 kart · Ücretsiz','7 cards · Free')}</span><h1 className="text-xl font-extrabold">{title}</h1>
 <p className="mt-2 text-sm text-ink-muted">{guessing?l('Telefonu tutan kişi kartı okur. Diğeri cevabı tahmin eder. Sonra gerçek cevabı sesli paylaşın ve rolleri değiştirin. Grupta her kartta iki gönüllü seçin. Puan yok, cevap kaydı yok.','The person holding the phone reads the card. Someone else guesses their answer. Then share the real answer aloud and swap roles. In a group, pick two volunteers per card. No score and no answers stored.'):l('Kişi sayısını ve sohbetin derinliğini seç. Sana uygun yedi kart hazırlayalım.','Choose a player count and depth for a seven-card round that fits your table.')}</p>
 {!guessing&&<><fieldset className="mt-4"><legend className="mb-2 text-sm font-bold">{l('Kaç kişisiniz?','How many players?')}</legend><div className="grid grid-cols-2 gap-2">{[false,true].map(g=><button key={String(g)} type="button" aria-pressed={g===group} className={g===group?actionMain:actionSoft} onClick={()=>setGroup(g)}>{g?l('3–8 kişi','3–8 people'):l('2 kişi','2 people')}</button>)}</div></fieldset>
 <fieldset className="mt-4"><legend className="mb-2 text-sm font-bold">{l('Sohbet nasıl olsun?','How deep should it go?')}</legend><div className="grid grid-cols-3 gap-2">{(['light','mixed','deep'] as const).map((d,i)=><button key={d} type="button" aria-pressed={d===depth} className={d===depth?actionMain:actionSoft} onClick={()=>setDepth(d)}>{(tr?['Hafif','Karışık','Derin']:['Light','Mixed','Deep'])[i]}</button>)}</div></fieldset></>}
 <button type="button" className={actionMain+' mt-4 w-full'} onClick={start}>{l('Turu başlat','Start round')}</button></article></main>:finish?<main className={shell}><article className={panel}><span className={badge}>07/07</span><h1 className="text-xl font-extrabold">{l('Tur tamamlandı','Round complete')}</h1>{!guessing&&<p className="mt-2 text-sm">{l('Konuşulan','Discussed')}: {7-Object.values(passed).filter(Boolean).length} · {l('Pas','Passed')}: {Object.values(passed).filter(Boolean).length}</p>}<button type="button" className={actionMain+' mt-4 w-full'} onClick={()=>go(-1)}>{l('Yeni tur','New round')}</button><button type="button" className={actionSoft+' mt-2 w-full'} onClick={onExit}>{l('Keşfet’e dön','Back to Explore')}</button></article></main>:<>
 <main className={shell}><article className={panel} aria-live="polite"><span className={badge} data-testid="extra-counter">{'0'+(at+1)}/07{guessing?' · '+(revealed?l('Gerçek cevap','Real answer'):l('Tahmin zamanı','Time to guess')):''}</span>
 <h1 className="text-xl font-extrabold leading-snug" data-testid="extra-question">{(guessing?GUESS[at][0]:questions[at])[language]}</h1>
 {guessing&&<p className="mt-4 text-sm leading-relaxed text-ink-muted">{revealed?l('Şimdi kartı okuyan gerçek cevabı sesli paylaşsın. Ardından: ','Have the reader share their real answer aloud. Then: ')+GUESS[at][1][language]:l('Kartı okuyan şimdilik cevap vermesin. Diğer oyuncu önce sesli tahmin etsin.','The reader keeps their answer to themselves for now. The other player guesses out loud first.')}</p>}</article></main>
 <footer className="grid shrink-0 grid-cols-[auto_auto_1fr] gap-2 px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))]"><button type="button" className={actionSoft} onClick={()=>go(at-1)}>{l('Geri','Back')}</button><button type="button" className={actionSoft} onClick={()=>next(true)}>{l('Pas','Pass')}</button><button type="button" className={actionMain} onClick={()=>guessing&&!revealed?setRevealed(true):next(false)}>{guessing&&!revealed?l('Tahmin edildi','Guess made'):at===6?l('Turu bitir','Finish round'):l('Sonraki','Next')}</button></footer></>}
 </ModeShell>;
}
