"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/components/store-provider";
import { formatNpr } from "@/lib/products";
import { submitToFormSubmit } from "@/lib/form-submit";

const provinces = ["कोशी प्रदेश","मधेश प्रदेश","बागमती प्रदेश","गण्डकी प्रदेश","लुम्बिनी प्रदेश","कर्णाली प्रदेश","सुदूरपश्चिम प्रदेश"];
export function CheckoutForm() {
  const {cart, removeFromCart} = useStore(); const router = useRouter();
  const [busy,setBusy]=useState(false); const [error,setError]=useState(""); const [success,setSuccess]=useState("");
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError(""); setSuccess("");
    const formElement=event.currentTarget; const form=new FormData(formElement); const body=Object.fromEntries([...form.entries()].map(([key,value])=>[key,String(value)]));
    const payload={...body,ward:Number(body.ward),items:cart.map(({product,quantity})=>({productId:product.id,quantity}))};
    try {
      const itemDetails=cart.map(({product,quantity})=>`- ${product.name} | SKU: ${product.sku??"छैन"} | परिमाण: ${quantity} | प्रति सामान: ${formatNpr(product.pricePaisa)}`).join("\n");
      await submitToFormSubmit({...body,_subject:"वेबसाइटबाट नयाँ अर्डर अनुरोध",_url:window.location.href,...(body.email?{_replyto:body.email}:{}),requested_items:itemDetails});
      let message="तपाईंको अर्डर अनुरोध इमेलमार्फत पसलमा पठाइयो। पसलले मूल्य, मौज्दात र ढुवानीबारे पुष्टि गरेपछि अर्डर निश्चित हुनेछ।";
      try {
        const response=await fetch("/api/checkout",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(payload)});
        if(response.ok){const result=await response.json() as {orderNumber?:string;status?:string;totalPaisa?:number|null};message=result.status==="PENDING"?`तपाईंको COD अर्डर अनुरोध ${result.orderNumber} नम्बरमा दर्ता भयो। कुल रकम ${formatNpr(result.totalPaisa)} छ; पसलले अर्डर प्रक्रिया पुष्टि गर्नेछ।`:`तपाईंको अनुरोध ${result.orderNumber} नम्बरमा दर्ता भयो। पसलले मूल्य, मौज्दात र ढुवानीबारे पुष्टि गरेपछि अर्डर निश्चित हुनेछ।`;}
        else console.warn("FormSubmit received the checkout request, but local order saving failed",response.status);
      } catch(error) {console.warn("FormSubmit received the checkout request, but local order saving failed",error);}
      setSuccess(message); cart.forEach(({product})=>removeFromCart(product.id)); formElement.reset();
    } catch(err) { setError(err instanceof Error?err.message:"अहिले अनुरोध पठाउन सकिएन।"); } finally {setBusy(false);}
  }
  if(!cart.length&&!success) return <div className="empty-state" style={{marginBlock:"35px 80px"}}><h2>किनमेल सूची खाली छ</h2><p>अर्डर अनुरोध अघि सूचीमा सामान थप्नुहोस्।</p><button className="button button-outline" onClick={()=>router.push("/products")}>सामान हेर्नुहोस्</button></div>;
  return <form className="form-card" onSubmit={submit}>
    {success&&<div className="form-success" role="status">{success}<p><button className="button button-outline" type="button" onClick={()=>router.push("/products")}>थप सामान हेर्नुहोस्</button></p></div>}
    {!success&&<><div className="notice" style={{marginBottom:20}}>मूल्य, मौज्दात र ढुवानी क्षेत्र पसलले पुष्टि नगरेसम्म यो अर्डर अनुरोधका रूपमा सुरक्षित हुन्छ। COD पसलले सक्षम पारेका सेवा क्षेत्रमा मात्र देखिन्छ; अनलाइन भुक्तानी हाल उपलब्ध छैन।</div><div className="form-grid">
      <div className="form-field"><label htmlFor="name">पूरा नाम *</label><input id="name" name="name" required minLength={2} maxLength={100}/></div>
      <div className="form-field"><label htmlFor="phone">मोबाइल नम्बर *</label><input id="phone" name="phone" required placeholder="98XXXXXXXX" pattern="(\+?977[- ]?)?9[6-9]\d{8}"/><span className="form-help">नेपालका मोबाइल नम्बर मात्र</span></div>
      <div className="form-field full"><label htmlFor="email">इमेल (वैकल्पिक)</label><input id="email" name="email" type="email"/></div>
      <div className="form-field"><label htmlFor="province">प्रदेश *</label><select id="province" name="province" required defaultValue=""><option value="" disabled>प्रदेश छान्नुहोस्</option>{provinces.map((province)=><option key={province}>{province}</option>)}</select></div>
      <div className="form-field"><label htmlFor="district">जिल्ला *</label><input id="district" name="district" required/></div>
      <div className="form-field"><label htmlFor="municipality">नगरपालिका / गाउँपालिका *</label><input id="municipality" name="municipality" required/></div>
      <div className="form-field"><label htmlFor="ward">वडा नम्बर *</label><input id="ward" name="ward" type="number" min="1" max="35" required/></div>
      <div className="form-field full"><label htmlFor="details">विस्तृत ठेगाना *</label><textarea id="details" name="details" required minLength={5}/></div>
      <div className="form-field full"><label htmlFor="notes">अर्डरबारे थप जानकारी</label><textarea id="notes" name="notes" maxLength={500}/></div>
    </div>{error&&<p className="form-error" role="alert">{error}</p>}<button className="button button-primary" style={{marginTop:20}} disabled={busy}>{busy?"अनुरोध पठाउँदै…":"अर्डर अनुरोध पठाउनुहोस्"}</button></>}
  </form>;
}
