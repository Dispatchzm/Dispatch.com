/* Saves a checked load from the Add Load form into the database for review (or live, if the admin switched Auto upload on). */
import { configured, db } from "./auth.js";
import { doc, getDoc, writeBatch } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export async function submitLoad(load, contact, critical) {
  if (!configured) throw new Error("Database not set up");
  let auto = false;
  try { const s = await getDoc(doc(db, "meta", "settings")); auto = s.exists() && s.data().autoUpload === true; } catch (e) { /* treat as off */ }
  const id = "W-" + Date.now().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).slice(2, 5).toUpperCase();
  async function write(status) {
    const b = writeBatch(db);
    b.set(doc(db, "loads", id), { ...load, status: status, source: "public-form" });
    b.set(doc(db, "loadContacts", id), { ...contact, loadId: id, source: "public-form" });
    await b.commit();
    return status;
  }
  const want = auto && !critical ? "Active" : "Draft";
  try { return { id: id, status: await write(want) }; }
  catch (e) { if (want === "Active") return { id: id, status: await write("Draft") }; throw e; }   // switch was turned off meanwhile
}
