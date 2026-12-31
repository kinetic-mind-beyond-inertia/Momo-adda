// Momo Adda v18 - Admin Panel (Direct Firestore)
import { db } from "./firebase-config.js";
import { collection, getDocs, query, orderBy, updateDoc, doc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

window.loadAdminData = async () => {
  const usersEl = document.getElementById("admin-users-list");
  const ordersEl = document.getElementById("admin-orders-list");

  try {
    const userSnap = await getDocs(collection(db, "users"));
    if (userSnap.empty) {
      usersEl.innerHTML = `<p>अभी कोई यूज़र रजिस्टर नहीं है।</p>`;
    } else {
      usersEl.innerHTML = userSnap.docs.map(d => {
        const u = d.data();
        return `
          <div style="padding:10px;border:1px solid #e2e8f0;border-radius:10px;margin-bottom:8px;">
            <strong>${u.name || "—"}</strong> • ${u.phone || "—"}<br/>
            <span style="color:#64748b;">${u.email || "—"} | Gender: ${u.gender || "Not set"} ${u.genderLocked ? "🔒" : ""}</span>
          </div>`;
      }).join("");
    }
  } catch (e) {
    usersEl.innerHTML = `<p style="color:#dc2626;">यूज़र्स लोड त्रुटि: ${e.message}</p>`;
  }

  try {
    const orderSnap = await getDocs(query(collection(db, "orders"), orderBy("createdAt", "desc")));
    if (orderSnap.empty) {
      ordersEl.innerHTML = `<p>अभी कोई ऑर्डर नहीं है।</p>`;
    } else {
      ordersEl.innerHTML = orderSnap.docs.map(d => {
        const o = d.data();
        const gpsText = o.gps ? `${o.gps.lat.toFixed(5)}, ${o.gps.lng.toFixed(5)}` : "N/A";
        return `
          <div style="padding:10px;border:1px solid #e2e8f0;border-radius:10px;margin-bottom:8px;">
            <strong>${o.customerName}</strong> (${o.customerPhone}) — <strong>₹${o.grandTotal}</strong><br/>
            <span style="color:#64748b;">Status: ${o.status} | GPS: ${gpsText}</span><br/>
            <div style="margin-top:6px;display:flex;gap:6px;">
              <button class="btn btn-outline btn-sm" onclick="setOrderStatus('${d.id}', 'Preparing')">Preparing</button>
              <button class="btn btn-primary btn-sm" onclick="setOrderStatus('${d.id}', 'Delivered')">Delivered</button>
            </div>
          </div>`;
      }).join("");
    }
  } catch (e) {
    ordersEl.innerHTML = `<p style="color:#dc2626;">ऑर्डर्स लोड त्रुटि: ${e.message}</p>`;
  }
};

window.setOrderStatus = async (orderId, status) => {
  await updateDoc(doc(db, "orders", orderId), { status });
  window.loadAdminData();
};

window.addEventListener("DOMContentLoaded", window.loadAdminData);
