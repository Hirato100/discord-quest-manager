'use client';
import { useEffect, useState } from "react";
type User = { id: string; username: string; global_name?: string };
export default function Home() {
 const [user,setUser]=useState<User|null>(null);
 const [busy,setBusy]=useState(false);
 useEffect(()=>{fetch("/api/me").then(r=>r.ok?r.json():null).then(d=>setUser(d?.user??null)).catch(()=>{});},[]);
 async function connect(){setBusy(true);try{const r=await fetch("/api/auth/discord");const d=await r.json();if(d.url)window.location.href=d.url;else alert(d.error||"Configuration Discord manquante.");}finally{setBusy(false);}}
 async function logout(){await fetch("/api/logout",{method:"POST"});setUser(null);}
 return <main className="shell">
  <aside className="sidebar"><div className="brand"><div className="brandIcon">Q</div><span>Quest Manager</span></div><nav><a className="active">▦　Vue d’ensemble</a><a>◉　Mes quêtes</a><a>◷　Historique</a><a>⚙　Paramètres</a></nav><div className="sideNote">Suivi personnel des quêtes<br/>Discord</div></aside>
  <section className="main"><header><div><p className="eyebrow">ESPACE PERSONNEL</p><h1>Vue d’ensemble</h1><p className="muted">Retrouve ici le suivi de tes quêtes Discord.</p></div>{user?<button className="userButton" onClick={logout}>{user.global_name||user.username} · Déconnexion</button>:<button onClick={connect} disabled={busy}>{busy?"Connexion…":"Connecter Discord"}</button>}</header>
   <div className="welcome"><div><span className="pill">TABLEAU DE BORD</span><h2>{user?`Content de te revoir, ${user.global_name||user.username} !`:"Bienvenue sur Quest Manager"}</h2><p>{user?"Ton compte Discord est connecté. Les données de quêtes ne sont pas exposées par l’API publique standard.":"Connecte ton compte via OAuth2 officiel pour commencer."}</p></div><div className="orb">✦</div></div>
   <div className="stats"><article><span>Quêtes disponibles</span><strong>—</strong><small>Source officielle non disponible</small></article><article><span>En cours</span><strong>—</strong><small>En attente d’une intégration autorisée</small></article><article><span>Terminées</span><strong>—</strong><small>Pas de données de progression</small></article></div>
   <section className="panel"><div className="panelHead"><div><h3>Mes quêtes</h3><p className="muted">Les informations seront affichées lorsqu’une source prise en charge sera disponible.</p></div><span className="status">● Démo</span></div><div className="empty"><div className="emptyIcon">✧</div><b>Aucune quête synchronisée</b><p>Discord ne fournit pas les quêtes et leur progression via son API publique standard. Ce tableau de bord ne simule donc pas de fausses quêtes.</p></div></section>
   <p className="foot">Connexion OAuth2 officielle · Aucun mot de passe Discord demandé · Aucun self-bot</p>
  </section>
 </main>;
}
