"use client";

import { useState } from "react";
import { submitToFormSubmit } from "@/lib/form-submit";

export function WholesaleForm() {
  const [busy,setBusy]=useState(false); const [error,setError]=useState(""); const [success,setSuccess]=useState("");
  async function submit(event: React.FormEvent<HTMLFormElement>) { event.preventDefault();setBusy(true);setError("");setSuccess("");const form=event.currentTarget;const values=Object.fromEntries([...new FormData(form).entries()].map(([key,value])=>[key,String(value)]));try{await submitToFormSubmit({...values,_subject:"वेबसाइटबाट नयाँ थोक सोधपुछ",_url:window.location.href});try{await fetch("/api/wholesale",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(values)});}catch(error){console.warn("FormSubmit received the wholesale enquiry, but local database saving failed",error);}setSuccess("तपाईंको थोक खरिदसम्बन्धी सोधपुछ पसलमा पठाइयो। पसलले विवरण हेरेर सम्पर्क गर्नेछ।");form.reset();}catch(err){setError(err instanceof Error?err.message:"अहिले अनुरोध पठाउन सकिएन।");}finally{setBusy(false);}}
  return <form className="form-card" onSubmit={submit}><div className="notice" style={{marginBottom:19}}>मूल्य, न्यूनतम परिमाण र उपलब्धता पसलले पुष्टि गरेपछि जानकारी दिइनेछ।</div>{success&&<div className="form-success" role="status">{success}</div>}<div className="form-grid">
    <div className="form-field"><label htmlFor="name">पूरा नाम *</label><input id="name" name="name" required minLength={2} maxLength={100}/></div><div className="form-field"><label htmlFor="businessName">पसल / व्यवसायको नाम</label><input id="businessName" name="businessName" maxLength={120}/></div>
    <div className="form-field"><label htmlFor="phone">मोबाइल नम्बर *</label><input id="phone" name="phone" required placeholder="98XXXXXXXX" pattern="(\+?977[- ]?)?9[6-9]\d{8}"/></div><div className="form-field"><label htmlFor="productType">आवश्यक सामानको प्रकार *</label><input id="productType" name="productType" required maxLength={200}/></div>
    <div className="form-field"><label htmlFor="quantity">अनुमानित परिमाण *</label><input id="quantity" name="quantity" required maxLength={100} placeholder="उदाहरण: आवश्यक संख्या / विवरण"/></div><div className="form-field full"><label htmlFor="message">थप जानकारी</label><textarea id="message" name="message" maxLength={1000}/></div>
  </div>{error&&<p role="alert" className="form-error">{error}</p>}<button className="button button-primary" style={{marginTop:20}} disabled={busy}>{busy?"पठाउँदै…":"सोधपुछ पठाउनुहोस्"}</button></form>;
}
