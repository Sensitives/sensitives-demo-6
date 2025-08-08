
import React, { useState, createContext, useContext, useRef, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Dynamite from './Dynamite';

const WalletContext = createContext();
export const useWallet = () => useContext(WalletContext);

function Header({onToggleChat}) {
  const { wallet, selectedCurrency, setSelectedCurrency } = useWallet();
  const currentBalance = wallet[selectedCurrency];

  return (
    <header className="border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src="/assets/brisk-logo.png" alt="Brisk" className="h-9 w-auto" />
        </Link>

        <div className="flex-1 flex justify-center">
          <div className="flex items-center gap-4 px-4 py-2 rounded-2xl glass">
            <label className="flex items-center gap-2 text-sm">
              Bet with:
              <select
                value={selectedCurrency}
                onChange={e => setSelectedCurrency(e.target.value)}
                className="bg-[#021526] border border-white/20 rounded px-2 py-1 text-white"
              >
                <option value="coins">Coins</option>
                <option value="cash">Cash</option>
              </select>
            </label>
            <div className="opacity-40">|</div>
            <div className="text-sm">
              {selectedCurrency === 'coins' ? 'Coins' : 'Cash'}:&nbsp;
              <span className="font-mono font-bold">{currentBalance}</span>
            </div>
          </div>
        </div>

        <div className="icon-row">
          <button className="icon-btn" title="Search (coming soon)">🔍</button>
          <button className="icon-btn" title="Profile (coming soon)">👤</button>
          <button className="icon-btn" title="Notifications (coming soon)">🔔</button>
          <button className="icon-btn" title="Chat" onClick={onToggleChat}>💬</button>
        </div>
      </div>
    </header>
  );
}

function ChatDrawer({open,onClose}) {
  const [messages, setMessages] = useState([
    {id:1, who:'system', text:'Welcome to Brisk Chat!'},
  ]);
  const [text, setText] = useState('');
  const ref = useRef(null);
  useEffect(()=>{ if(open) ref.current?.scrollTo(0, 999999); }, [messages, open]);

  function send(){
    if(!text.trim()) return;
    setMessages(m => [...m, {id:Date.now(), who:'you', text:text.trim()}]);
    setText('');
  }

  return (
    <div className={`fixed top-0 right-0 h-full bg-[#0a2238]/95 border-l border-white/10 transition-transform ${open?'translate-x-0':'translate-x-full'}`} style={{width:360}}>
      <div className="p-3 flex items-center justify-between border-b border-white/10">
        <div className="font-semibold">Chat</div>
        <button className="icon-btn" onClick={onClose}>✕</button>
      </div>
      <div ref={ref} className="p-3 overflow-auto" style={{height:'calc(100% - 120px)'}}>
        {messages.map(m=>(
          <div key={m.id} className={`mb-2 text-sm ${m.who==='you'?'text-right':''}`}>
            <span className={`inline-block px-3 py-2 rounded-lg ${m.who==='you'?'bg-ice3':'bg-white/10'}`}>{m.text}</span>
          </div>
        ))}
      </div>
      <div className="p-3 border-t border-white/10">
        <div className="flex gap-2">
          <input value={text} onChange={e=>setText(e.target.value)} onKeyDown={(e)=>e.key==='Enter'&&send()} placeholder="Type a message..." className="input-clean flex-1" />
          <button className="btn btn-primary" onClick={send}>Send</button>
        </div>
      </div>
    </div>
  );
}

function Home() {
  const navigate = useNavigate();
  return (
    <main className="p-6 max-w-6xl mx-auto">
      <h1 className="sr-only">Brisk</h1>
      <div className="grid place-items-center">
        <button
          onClick={() => navigate('/dynamite')}
          className="glass rounded-2xl p-4 w-72 hover:brightness-110 transition"
          aria-label="Play Dynamite"
        >
          <img src="/assets/dynamite-thumb.png" alt="Dynamite" className="w-full rounded-xl" />
        </button>
      </div>
    </main>
  );
}

export default function App() {
  const [wallet, setWallet] = useState({ coins: 100, cash: 100 });
  const [selectedCurrency, setSelectedCurrency] = useState('coins');
  const [chatOpen, setChatOpen] = useState(false);

  function updateWallet(amount) {
    setWallet(w => {
      const cur = w[selectedCurrency];
      let updated = cur + amount;
      if (updated < 0) updated = 0;
      return { ...w, [selectedCurrency]: updated };
    });
  }

  return (
    <WalletContext.Provider value={{ wallet, selectedCurrency, setSelectedCurrency, updateWallet }}>
      <div className="min-h-screen bg-icy text-white flex flex-col">
        <Header onToggleChat={()=>setChatOpen(v=>!v)} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dynamite" element={<Dynamite />} />
        </Routes>
        <ChatDrawer open={chatOpen} onClose={()=>setChatOpen(false)} />
      </div>
    </WalletContext.Provider>
  );
}
