
// Public browser configuration for HeloxAI.
// Never put Supabase service-role keys, Stripe secret keys, or other server secrets here.

window.__ENV__ = {
  SUPABASE_URL: "https://acbnqeeukfxewiqswgbw.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_mdq6gg8yew7yAWHzFy_Rnw_1zph_VTF",
  FREE_AI_URL: "https://api.heloxai.xyz",
  PREMIUM_AI_URL: "https://billy-free-ai-production.up.railway.app",
  TURNSTILE_SITE_KEY: "0x4AAAAAACxvfQw84rEK9JtR",
  BACKEND_URL: "https://vidmint-withdraw-production.up.railway.app",
  STRIPE_PAYMENT_LINK: "https://buy.stripe.com/eVq4gzbXL8Srdig0oB53O06",
  RECAPTCHA_SITE_KEY: "6Le6lZksAAAAAJrbiMWvHD4zUC3lHiNFCTLeAJgC",
  ONESIGNAL_APP_ID: "7fad2e88-14b3-42b4-84f6-19d924af5b1e",
  APP_NAME: "HeloXAi"
};

// Initialize Supabase
if (!window.supabaseClient) {
  if (!window.supabase?.createClient) {
    console.error("Supabase library has not loaded.");
  } else {
    window.supabaseClient = window.supabase.createClient(
      window.__ENV__.SUPABASE_URL,
      window.__ENV__.SUPABASE_ANON_KEY
    );
  }
}

// Make the client available under both names
window.db = window.supabaseClient;
