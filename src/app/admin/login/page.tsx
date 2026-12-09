"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLoginPage() {
  const router=useRouter();const [error,setError]=useState("");const [busy,setBusy]=useState(false);
  async function submit(event:React.FormEvent<HTMLFormElement>){event.preventDefault();setBusy(true);setError("");const form=event.currentTarget;const data=Object.fromEntries(new FormData(form).entries());try{const response=await fetch("/api/admin/login",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(data)});const result=await response.json() as {error?:string};if(!response.ok)throw new Error(result.error??"लगइन गर्न सकिएन।");router.replace("/admin");}catch(err){setError(err instanceof Error?err.message:"लगइन गर्न सकिएन।");}finally{setBusy(false);}}
  return <main><section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">होम</Link><span>›</span><span>व्यवस्थापक लगइन</span></div><h1>व्यवस्थापक लगइन</h1><p>व्यवसायका व्यवस्थापकका लागि मात्र।</p></div></section><form className="form-card" onSubmit={submit}><div className="form-field"><label htmlFor="email">इमेल</label><input id="email" name="email" type="email" autoComplete="username" required/></div><div className="form-field" style={{marginTop:14}}><label htmlFor="password">पासवर्ड</label><input id="password" name="password" type="password" autoComplete="current-password" required/></div>{error&&<p className="form-error" role="alert">{error}</p>}<button className="button button-primary" style={{marginTop:20}} disabled={busy}>{busy?"जाँच्दै…":"लगइन गर्नुहोस्"}</button></form></main>;
}
