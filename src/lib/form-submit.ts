"use client";

const formSubmitEndpoint = "https://formsubmit.co/ajax/rakesclicks@gmail.com";

type FormSubmitResponse = {
  success?: string | boolean;
  message?: string;
};

export async function submitToFormSubmit(fields: Record<string, string>) {
  const response = await fetch(formSubmitEndpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(fields),
    signal: AbortSignal.timeout(15_000),
  });

  let result: FormSubmitResponse;
  try {
    result = await response.json() as FormSubmitResponse;
  } catch {
    throw new Error("FormSubmit.co ले बुझ्न सकिने जवाफ दिएन। केही समयपछि फेरि प्रयास गर्नुहोस्।");
  }

  if (!response.ok || String(result.success) !== "true") {
    throw new Error(result.message || "FormSubmit.co मा फाराम पठाउन सकिएन।");
  }

  return result;
}
