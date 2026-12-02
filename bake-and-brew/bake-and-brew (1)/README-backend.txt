GOING LIVE (real accounts + real money)
A plain HTML site cannot safely store passwords or take payments. Before launch:
1. Accounts: move Auth/Orders in script.js to a server + database (Supabase, Firebase Auth, or your own API).
2. Payments (Philippines): use PayMongo or Xendit (GCash, Maya, cards). Your server creates a checkout
   session with your SECRET key and returns a checkoutUrl; the browser redirects there. Card numbers
   must NEVER touch your own code. Use a webhook to mark orders paid.
3. Replace simulatePayment() in script.js (instructions are in the comment).
4. Serve over HTTPS.
