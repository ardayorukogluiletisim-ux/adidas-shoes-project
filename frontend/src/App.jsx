import { useEffect, useState } from "react";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "./api/usersApi";

// Orijinal renk fonksiyonun (Değiştirilmedi)
const getRandomColor = () => {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
};

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ id: null, Name: "", Email: "", fotografurl: "", cinsiyet: "", fiyat: "", urunlink: "" });
  const [loading, setLoading] = useState(false);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch (err) {
      console.error("Kullanıcılar alınamadı:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.Name || !form.Email || !form.fotografurl || !form.cinsiyet || !form.fiyat || !form.urunlink) {
      alert("Tüm alanları doldurunuz!");
      return;
    }

    try {
      const payload = {
        Name: form.Name,
        Email: form.Email,
        fotografurl: form.fotografurl,
        cinsiyet: form.cinsiyet,
        fiyat: form.fiyat,
        urunlink: form.urunlink
      };

      if (form.id) {
        await updateUser(form.id, payload);
      } else {
        await createUser(payload);
      }

      setForm({ id: null, Name: "", Email: "", fotografurl: "", cinsiyet: "", fiyat: "", urunlink: "" });
      await loadUsers();
    } catch (err) {
      console.error("Kaydetme hatası:", err);
      alert("Kayıt sırasında hata oluştu");
    }
  };

  const handleEdit = (user) => {
    setForm({
      id: user.Id,
      Name: user.Name,
      Email: user.Email,
      fotografurl: user.fotografurl || "",
      cinsiyet: user.cinsiyet,
      fiyat: user.fiyat,
      urunlink: user.urunlink
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Silmek istediğine emin misin?")) return;
    try {
      await deleteUser(id);
      await loadUsers();
    } catch (err) {
      console.error("Silme hatası:", err);
    }
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      minHeight: "100vh",
      width: "100%",
      fontFamily: "'Poppins', sans-serif",
      padding: "60px 20px",
      boxSizing: "border-box",
      color: "white",
      // Arka planı kapatan siyah duvar kaldırıldı, şeffaf bırakıldı
    }}>
      
 

      {/* MODERN GLASSMORPHISM FORM */}
      <form onSubmit={handleSubmit} style={{ 
          marginBottom: "60px", 
          backgroundColor: "rgba(255, 255, 255, 0.05)", 
          backdropFilter: "blur(15px)",
          padding: "40px", 
          borderRadius: "30px",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
          width: "100%",
          maxWidth: "700px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr", 
          gap: "20px"
      }}>
        {/* Başlık alanı tüm ızgarayı kaplamalı (span 2) */}
        <div style={{ gridColumn: "span 2", textAlign: "center", marginBottom: "30px" }}>
            <h1 style={{ 
                textAlign: "center", 
                fontWeight: "900", 
                letterSpacing: "4px", 
                textTransform: "uppercase", 
                margin: "0 auto", 
                fontSize: "2.5rem",
                borderBottom: "4px solid white",
                paddingBottom: "15px",
                width: "fit-content", // Çizginin yazı kadar kalmasını sağlar
                display: "inline-block" // Ortalamayı garantiye alır
            }}> 
                ADİDAS AYAKKABI VERİTABANI 
            </h1>
        </div>
      
        <h2 style={{ gridColumn: "span 2", textAlign: "center", fontSize: "1.2rem", fontWeight: "600", opacity: "0.8", marginBottom: "10px", textTransform: "uppercase", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "10px" }}>
            {form.id ? "Ürünü Düzenle" : "Yeni Ürün Ekle"}
        </h2>

        {[
          { label: "AYAKKABI MODELİ", name: "Email", val: form.Email, ph: "Model Giriniz" },
          { label: "AYAKKABI TÜRÜ", name: "Name", val: form.Name, ph: "Tür Giriniz" },
          { label: "ÜRÜN FİYATI", name: "fiyat", val: form.fiyat, ph: "Fiyat Giriniz" },
          { label: "ÜRÜN CİNSİYETİ", name: "cinsiyet", val: form.cinsiyet, ph: "Cinsiyet Giriniz" },
          { label: "ÜRÜN SİTE LİNKİ", name: "urunlink", val: form.urunlink, ph: "Site Linkini Yapıştırın" },
          { label: "ÜRÜN GÖRSEL LİNKİ", name: "fotografurl", val: form.fotografurl, ph: "Görsel URL'sini Yapıştırın" }
        ].map((field) => (
          <div key={field.name} style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            <label style={{ fontSize: "11px", fontWeight: "700", opacity: "0.6" }}>{field.label}</label>
            <input 
              name={field.name} 
              value={field.val} 
              onChange={handleChange} 
              placeholder={field.ph} 
              style={{ 
                padding: "12px", 
                borderRadius: "10px", 
                border: "1px solid rgba(255,255,255,0.2)", 
                background: "rgba(0,0,0,0.3)", // Kutuların içi hafif koyu ama saydam
                color: "white", 
                outline: "none"
              }} 
            />
          </div>
        ))}

        <div style={{ gridColumn: "span 2", display: "flex", gap: "15px", marginTop: "10px" }}>
          <button type="submit" style={{ 
            flex: 2, 
            padding: "15px", 
            cursor: "pointer", 
            backgroundColor: "white", 
            color: "black", 
            fontWeight: "800", 
            border: "none", 
            borderRadius: "50px", 
            textTransform: "uppercase", 
            transition: "0.3s" 
          }}>
            {form.id ? "Güncelle" : "Ekle"}
          </button>
          {form.id && (
            <button type="button" onClick={() => setForm({ id: null, Name: "", Email: "", fotografurl: "", cinsiyet: "", fiyat: "", urunlink: "" })} 
                    style={{ flex: 1, padding: "15px", cursor: "pointer", background: "rgba(255,255,255,0.1)", color: "white", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "50px" }}>
              İPTAL
            </button>
          )}
        </div>
      </form>

      {/* KARTLAR LİSTESİ (Orijinal yapı ve renkler korundu) */}
      {loading ? <p>Yükleniyor...</p> : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "40px", justifyContent: "center", width: "100%", padding: "20px" }}>
          {users.map((u) => (
            <div key={u.Id} style={{
              width: "300px",
              backgroundColor: getRandomColor(), 
              borderRadius: "12px",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              paddingBottom: "15px",
              boxShadow: "0 8px 16px rgba(0,0,0,0.5)",
              color: "#000", 
              transition: "transform 0.3s ease",
            }}
              onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
              onMouseOut={(e) => e.currentTarget.style.transform = "scale(1.0)"}
            >
              <div style={{ width: "100%", height: "250px", backgroundColor: "white" }}>
                {u.fotografurl ? (
                  <img src={u.fotografurl} alt={u.Name} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                ) : (
                  <div style={{ textAlign: "center", paddingTop: "110px" }}>Görsel Yok</div>
                )}
              </div>

              <div style={{ padding: "15px", textAlign: "center", width: "100%" }}>
                <h3 style={{ fontSize: "18px", margin: "5px 0", fontWeight: "900", textTransform: "uppercase" }}>{u.Email}</h3>
                <h3 style={{ fontSize: "22px", margin: "5px 0", fontWeight: "bold" }}>{u.fiyat}</h3>
                <h3 style={{ fontSize: "15px", margin: "5px 0" }}> {u.Name} </h3>
                <h3 style={{ fontSize: "14px", margin: "5px 0" }}> {u.cinsiyet}</h3>
                
                <div style={{ margin: "15px 0" }}>
                  {u.urunlink ? (
                    <a
                      href={u.urunlink.startsWith('http') ? u.urunlink : `https://${u.urunlink}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-block",
                        padding: "8px 25px",
                        backgroundColor: "#000",
                        color: "#fff",
                        textDecoration: "none",
                        fontSize: "12px",
                        fontWeight: "bold",
                        borderRadius: "20px",
                        textTransform: "uppercase"
                      }}
                    >
                      Ürüne Git
                    </a>
                  ) : (
                    <span style={{ fontSize: "11px", color: "#666" }}>Link Yok</span>
                  )}
                </div>
                <p style={{ fontSize: "10px", opacity: "0.6" }}>Veritabanı ID: {u.Id}</p>
              </div>

              <div style={{ display: "flex", gap: "15px" }}>
                <button onClick={() => handleEdit(u)} style={{ padding: "6px 12px", borderRadius: "4px", border: "1px solid black", background: "none", cursor: "pointer", fontWeight: "bold" }}>Düzenle</button>
                <button onClick={() => handleDelete(u.Id)} style={{ padding: "6px 12px", borderRadius: "4px", backgroundColor: "black", color: "white", border: "none", cursor: "pointer" }}>Sil</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;