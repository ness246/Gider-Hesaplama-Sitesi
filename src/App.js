import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ThreeDDecorations from './components/ThreeDDecorations';
import './App.css';

// GSAP ScrollTrigger plugin'ini kaydet
gsap.registerPlugin(ScrollTrigger);

function App() {
  // Ana state'ler
  const [income, setIncome] = useState(0);
  const [expenses, setExpenses] = useState({
    // Faturalar
    su: 0,
    dogalgaz: 0,
    elektrik: 0,
    aidat: 0,
    telefon: 0,
    internet: 0,
    benzin: 0,
    // Alisveris
    haftalikAlisveris: 0,
    aylikAlisveris: 0,
    // Harcliklar
    enesHarcilik: 0,
    eyupHarcilik: 0
  });

  // Kalan para state'leri
  const [remainingFromShopping, setRemainingFromShopping] = useState(0);
  const [remainingFromIncome, setRemainingFromIncome] = useState(0);
  const [shoppingBudget, setShoppingBudget] = useState(2000); // Kullanici tarafindan belirlenebilir
  const [accumulatedSavings, setAccumulatedSavings] = useState({
    fromShopping: 0,
    fromIncome: 0
  });

  // Ref'ler animasyonlar icin
  const appRef = useRef(null);
  const incomeRef = useRef(null);
  const expensesRef = useRef(null);
  const summaryRef = useRef(null);
  const cardsRef = useRef([]);

  // localStorage'dan veri yukleme
  useEffect(() => {
    const savedIncome = localStorage.getItem('gelir-gider-income');
    const savedExpenses = localStorage.getItem('gelir-gider-expenses');
    const savedRemaining = localStorage.getItem('gelir-gider-remaining');
    const savedSavings = localStorage.getItem('gelir-gider-savings');
    const savedShoppingBudget = localStorage.getItem('gelir-gider-shopping-budget');
    
    if (savedIncome) {
      setIncome(parseFloat(savedIncome));
    }
    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses));
    }
    if (savedRemaining) {
      const remainingData = JSON.parse(savedRemaining);
      setRemainingFromShopping(remainingData.fromShopping || 0);
      setRemainingFromIncome(remainingData.fromIncome || 0);
    }
    if (savedSavings) {
      setAccumulatedSavings(JSON.parse(savedSavings));
    }
    if (savedShoppingBudget) {
      setShoppingBudget(parseFloat(savedShoppingBudget));
    }
  }, []);

  // Veri degistiginde localStorage'a kaydetme
  useEffect(() => {
    localStorage.setItem('gelir-gider-income', income.toString());
    localStorage.setItem('gelir-gider-expenses', JSON.stringify(expenses));
    localStorage.setItem('gelir-gider-remaining', JSON.stringify({
      fromShopping: remainingFromShopping,
      fromIncome: remainingFromIncome
    }));
    localStorage.setItem('gelir-gider-savings', JSON.stringify(accumulatedSavings));
    localStorage.setItem('gelir-gider-shopping-budget', shoppingBudget.toString());
  }, [income, expenses, remainingFromShopping, remainingFromIncome, accumulatedSavings, shoppingBudget]);

  // Sayfa yuklendiginde animasyonlari baslat
  useEffect(() => {
    // Ana container animasyonu
    gsap.fromTo(appRef.current, 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );

    // Kartlari sirayla animasyonla
    gsap.fromTo(cardsRef.current,
      { opacity: 0, y: 100, rotationX: 15 },
      { 
        opacity: 1, 
        y: 0, 
        rotationX: 0, 
        duration: 0.8, 
        stagger: 0.2, 
        ease: "power3.out",
        delay: 0.3
      }
    );

    // ScrollTrigger ile kart animasyonları
    cardsRef.current.forEach((card, index) => {
      if (card) {
        ScrollTrigger.create({
          trigger: card,
          start: "top 80%",
          onEnter: () => {
            gsap.to(card, {
              y: 0,
              opacity: 1,
              rotationX: 0,
              duration: 0.6,
              ease: "power3.out"
            });
          }
        });
      }
    });
  }, []);

  // Hesaplama fonksiyonlari
  const calculateFaturaTotal = () => {
    return expenses.su + expenses.dogalgaz + expenses.elektrik + 
           expenses.aidat + expenses.telefon + expenses.internet + expenses.benzin;
  };

  const calculateAlisverisTotal = () => {
    return expenses.haftalikAlisveris + expenses.aylikAlisveris;
  };

  const calculateHarcilikTotal = () => {
    return expenses.enesHarcilik + expenses.eyupHarcilik;
  };

  const calculateTotalExpenses = () => {
    return calculateFaturaTotal() + calculateAlisverisTotal() + calculateHarcilikTotal();
  };

  const calculateRemainingBudget = () => {
    return income - calculateTotalExpenses();
  };

  // Kalan para hesaplama fonksiyonları
  const calculateRemainingFromShopping = () => {
    const totalShopping = calculateAlisverisTotal();
    return shoppingBudget - totalShopping;
  };

  const calculateRemainingFromIncome = () => {
    return income - calculateTotalExpenses();
  };

  // Kalan paralari guncelleme
  useEffect(() => {
    setRemainingFromShopping(calculateRemainingFromShopping());
    setRemainingFromIncome(calculateRemainingFromIncome());
  }, [income, expenses, shoppingBudget]);

  // Birikmis parayi bir sonraki hesaplamaya ekleme
  const addSavingsToNextCalculation = () => {
    setAccumulatedSavings(prev => ({
      fromShopping: prev.fromShopping + remainingFromShopping,
      fromIncome: prev.fromIncome + remainingFromIncome
    }));
    
    // Kalan paralari sifirla
    setRemainingFromShopping(0);
    setRemainingFromIncome(0);
  };

  // Birikmis parayi sifirlama
  const resetSavings = () => {
    setAccumulatedSavings({
      fromShopping: 0,
      fromIncome: 0
    });
  };

  // Birikmis parayi mevcut gelire ekleme
  const addSavingsToIncome = () => {
    const totalSavings = accumulatedSavings.fromShopping + accumulatedSavings.fromIncome;
    setIncome(prev => prev + totalSavings);
    resetSavings();
  };

  // Animasyonlu sayi guncelleme fonksiyonu
  const animateNumber = (element, fromValue, toValue, duration = 0.8) => {
    gsap.fromTo(element, 
      { textContent: fromValue },
      { 
        textContent: toValue, 
        duration: duration,
        ease: "power2.out",
        snap: { textContent: 0.01 },
        onUpdate: function() {
          element.textContent = parseFloat(this.targets()[0].textContent).toFixed(2);
        }
      }
    );
  };

  // Input degisikliklerini handle etme
  const handleIncomeChange = (e) => {
    const newValue = parseFloat(e.target.value) || 0;
    setIncome(newValue);
  };

  const handleExpenseChange = (key, value, event) => {
    const newValue = parseFloat(value) || 0;
    setExpenses(prev => ({
      ...prev,
      [key]: newValue
    }));

    // Input animasyonu - çok hafif
    if (event) {
      gsap.to(event.target, {
        scale: 1.002,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut"
      });
    }
  };

  const handleShoppingBudgetChange = (e) => {
    const newValue = parseFloat(e.target.value) || 0;
    setShoppingBudget(newValue);
    
    // Input animasyonu - çok hafif
    gsap.to(e.target, {
      scale: 1.002,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: "power2.inOut"
    });
  };

  // Kart hover animasyonu
  const handleCardHover = (cardRef, isHovering) => {
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        y: isHovering ? -2 : 0,
        scale: isHovering ? 1.001 : 1,
        duration: 0.3,
        ease: "power2.out"
      });
    }
  };

  return (
    <div className="app" ref={appRef}>
      {/* 3D Dekoratif Objeler */}
      <ThreeDDecorations />
      
      {/* 3D Arka Plan Efektleri */}
      <div className="background-effects">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>


      {/* Hero Bolumu */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <div className="hero-countdown">
            <div className="countdown-item total-money">
              <div className="countdown-number">₺{calculateRemainingBudget().toFixed(2)}</div>
              <div className="countdown-label">Toplam Kalan Para</div>
            </div>
          </div>
          <div className="hero-info">
            <p className="hero-subtitle">Sonraki Ay Basliyor</p>
            <h1 className="hero-title">Gelir-Gider Takip Sistemi</h1>
            <p className="hero-description">
              Aylik gelir ve giderlerinizi profesyonel sekilde takip edin
            </p>
          </div>
        </div>
      </section>

      <header className="app-header modern-card" ref={el => cardsRef.current[0] = el}>
        <div className="card-header">
          <h1 className="main-title">
            <span className="title-icon">💰</span>
            <span className="title-text">Finansal Kontrol</span>
          </h1>
          <p className="subtitle">Modern ve etkili butce yonetimi</p>
          <div className="header-decoration"></div>
        </div>
      </header>

      <main className="app-main">
        {/* Gelir ve Butce Girisi */}
        <section 
          className="income-section modern-card" 
          ref={el => cardsRef.current[1] = el}
          onMouseEnter={() => handleCardHover({current: cardsRef.current[1]}, true)}
          onMouseLeave={() => handleCardHover({current: cardsRef.current[1]}, false)}
        >
          <div className="card-header">
            <h2 className="section-title">
              <span className="title-icon">📈</span>
              Gelir ve Butce
            </h2>
          </div>
          <div className="card-content">
            <div className="budget-grid">
              <div className="input-group">
                <label htmlFor="income" className="input-label">Aylik Gelir (₺)</label>
                <div className="input-container">
                  <input
                    id="income"
                    type="number"
                    value={income}
                    onChange={handleIncomeChange}
                    placeholder="0"
                    min="0"
                    step="0.01"
                    className="modern-input"
                  />
                  <div className="input-glow"></div>
                </div>
              </div>
              
              <div className="input-group">
                <label htmlFor="shoppingBudget" className="input-label">Alisveris Butcesi (₺)</label>
                <div className="input-container">
                  <input
                    id="shoppingBudget"
                    type="number"
                    value={shoppingBudget}
                    onChange={handleShoppingBudgetChange}
                    placeholder="2000"
                    min="0"
                    step="0.01"
                    className="modern-input"
                  />
                  <div className="input-glow"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gider Tablosu */}
        <section 
          className="expenses-section modern-card" 
          ref={el => cardsRef.current[2] = el}
          onMouseEnter={() => handleCardHover({current: cardsRef.current[2]}, true)}
          onMouseLeave={() => handleCardHover({current: cardsRef.current[2]}, false)}
        >
          <div className="card-header">
            <h2 className="section-title">
              <span className="title-icon">📊</span>
              Gider Detaylari
            </h2>
          </div>
          <div className="card-content">
            {/* Faturalar */}
            <div className="expense-category">
              <h3 className="category-title">
                <span className="category-icon">🏠</span>
                Faturalar
              </h3>
              <div className="expense-grid">
                <div className="expense-item">
                  <label className="expense-label">Su</label>
                  <div className="input-container">
                    <input
                      type="number"
                      value={expenses.su}
                      onChange={(e) => handleExpenseChange('su', e.target.value, e)}
                      placeholder="0"
                      min="0"
                      step="0.01"
                      className="modern-input"
                    />
                    <div className="input-glow"></div>
                  </div>
                </div>
                <div className="expense-item">
                  <label className="expense-label">Dogalgaz</label>
                  <div className="input-container">
                    <input
                      type="number"
                      value={expenses.dogalgaz}
                      onChange={(e) => handleExpenseChange('dogalgaz', e.target.value, e)}
                      placeholder="0"
                      min="0"
                      step="0.01"
                      className="modern-input"
                    />
                    <div className="input-glow"></div>
                  </div>
                </div>
                <div className="expense-item">
                  <label className="expense-label">Elektrik</label>
                  <div className="input-container">
                    <input
                      type="number"
                      value={expenses.elektrik}
                      onChange={(e) => handleExpenseChange('elektrik', e.target.value, e)}
                      placeholder="0"
                      min="0"
                      step="0.01"
                      className="modern-input"
                    />
                    <div className="input-glow"></div>
                  </div>
                </div>
                <div className="expense-item">
                  <label className="expense-label">Aidat</label>
                  <div className="input-container">
                    <input
                      type="number"
                      value={expenses.aidat}
                      onChange={(e) => handleExpenseChange('aidat', e.target.value, e)}
                      placeholder="0"
                      min="0"
                      step="0.01"
                      className="modern-input"
                    />
                    <div className="input-glow"></div>
                  </div>
                </div>
                <div className="expense-item">
                  <label className="expense-label">Telefon</label>
                  <div className="input-container">
                    <input
                      type="number"
                      value={expenses.telefon}
                      onChange={(e) => handleExpenseChange('telefon', e.target.value, e)}
                      placeholder="0"
                      min="0"
                      step="0.01"
                      className="modern-input"
                    />
                    <div className="input-glow"></div>
                  </div>
                </div>
                <div className="expense-item">
                  <label className="expense-label">Internet</label>
                  <div className="input-container">
                    <input
                      type="number"
                      value={expenses.internet}
                      onChange={(e) => handleExpenseChange('internet', e.target.value, e)}
                      placeholder="0"
                      min="0"
                      step="0.01"
                      className="modern-input"
                    />
                    <div className="input-glow"></div>
                  </div>
                </div>
                <div className="expense-item">
                  <label className="expense-label">Benzin</label>
                  <div className="input-container">
                    <input
                      type="number"
                      value={expenses.benzin}
                      onChange={(e) => handleExpenseChange('benzin', e.target.value, e)}
                      placeholder="0"
                      min="0"
                      step="0.01"
                      className="modern-input"
                    />
                    <div className="input-glow"></div>
                  </div>
                </div>
              </div>
              <div className="category-total">
                <div className="total-label">Fatura Toplami</div>
                <div className="total-value" ref={el => incomeRef.current = el}>
                  ₺{calculateFaturaTotal().toFixed(2)}
                </div>
              </div>
            </div>

            {/* Alisveris */}
            <div className="expense-category">
              <h3 className="category-title">
                <span className="category-icon">🛒</span>
                Alisveris
              </h3>
              <div className="expense-grid">
                <div className="expense-item">
                  <label className="expense-label">Haftalik Alisveris</label>
                  <div className="input-container">
                    <input
                      type="number"
                      value={expenses.haftalikAlisveris}
                      onChange={(e) => handleExpenseChange('haftalikAlisveris', e.target.value, e)}
                      placeholder="0"
                      min="0"
                      step="0.01"
                      className="modern-input"
                    />
                    <div className="input-glow"></div>
                  </div>
                </div>
                <div className="expense-item">
                  <label className="expense-label">Aylik Alisveris</label>
                  <div className="input-container">
                    <input
                      type="number"
                      value={expenses.aylikAlisveris}
                      onChange={(e) => handleExpenseChange('aylikAlisveris', e.target.value, e)}
                      placeholder="0"
                      min="0"
                      step="0.01"
                      className="modern-input"
                    />
                    <div className="input-glow"></div>
                  </div>
                </div>
              </div>
              <div className="category-total">
                <div className="total-label">Alisveris Toplami</div>
                <div className="total-value">
                  ₺{calculateAlisverisTotal().toFixed(2)}
                </div>
              </div>
            </div>

            {/* Harcliklar */}
            <div className="expense-category">
              <h3 className="category-title">
                <span className="category-icon">👥</span>
                Harcliklar
              </h3>
              <div className="expense-grid">
                <div className="expense-item">
                  <label className="expense-label">Enes Harcligi</label>
                  <div className="input-container">
                    <input
                      type="number"
                      value={expenses.enesHarcilik}
                      onChange={(e) => handleExpenseChange('enesHarcilik', e.target.value, e)}
                      placeholder="0"
                      min="0"
                      step="0.01"
                      className="modern-input"
                    />
                    <div className="input-glow"></div>
                  </div>
                </div>
                <div className="expense-item">
                  <label className="expense-label">Eyup Harcligi</label>
                  <div className="input-container">
                    <input
                      type="number"
                      value={expenses.eyupHarcilik}
                      onChange={(e) => handleExpenseChange('eyupHarcilik', e.target.value, e)}
                      placeholder="0"
                      min="0"
                      step="0.01"
                      className="modern-input"
                    />
                    <div className="input-glow"></div>
                  </div>
                </div>
              </div>
              <div className="category-total">
                <div className="total-label">Harclik Toplami</div>
                <div className="total-value">
                  ₺{calculateHarcilikTotal().toFixed(2)}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ozet */}
        <section 
          className="summary-section modern-card" 
          ref={el => cardsRef.current[3] = el}
          onMouseEnter={() => handleCardHover({current: cardsRef.current[3]}, true)}
          onMouseLeave={() => handleCardHover({current: cardsRef.current[3]}, false)}
        >
          <div className="card-header">
            <h2 className="section-title">
              <span className="title-icon">📋</span>
              Butce Ozeti
            </h2>
          </div>
          <div className="card-content">
            <div className="summary-grid">
              <div className="summary-item">
                <div className="summary-icon income-icon">💰</div>
                <div className="summary-info">
                  <span className="summary-label">Toplam Gelir</span>
                  <span className="summary-value income" ref={incomeRef}>
                    ₺{income.toFixed(2)}
                  </span>
                </div>
              </div>
              <div className="summary-item">
                <div className="summary-icon expense-icon">💸</div>
                <div className="summary-info">
                  <span className="summary-label">Toplam Gider</span>
                  <span className="summary-value expense" ref={expensesRef}>
                    ₺{calculateTotalExpenses().toFixed(2)}
                  </span>
                </div>
              </div>
              <div className="summary-item">
                <div className={`summary-icon ${calculateRemainingBudget() >= 0 ? 'positive-icon' : 'negative-icon'}`}>
                  {calculateRemainingBudget() >= 0 ? '✅' : '⚠️'}
                </div>
                <div className="summary-info">
                  <span className="summary-label">Kalan Butce</span>
                  <span className={`summary-value ${calculateRemainingBudget() >= 0 ? 'positive' : 'negative'}`} ref={summaryRef}>
                    ₺{calculateRemainingBudget().toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Kalan Para Bolumu */}
        <section 
          className="remaining-money-section modern-card" 
          ref={el => cardsRef.current[4] = el}
          onMouseEnter={() => handleCardHover({current: cardsRef.current[4]}, true)}
          onMouseLeave={() => handleCardHover({current: cardsRef.current[4]}, false)}
        >
          <div className="card-header">
            <h2 className="section-title">
              <span className="title-icon">💵</span>
              Kalan Para Takibi
            </h2>
          </div>
          <div className="card-content">
            <div className="remaining-grid">
              {/* Alisveristen Kalan */}
              <div className="remaining-item">
                <div className="remaining-header">
                  <div className="remaining-icon shopping-icon">🛒</div>
                  <h3 className="remaining-title">Alisveristen Kalan</h3>
                </div>
                <div className="remaining-content">
                  <div className="remaining-budget">
                    <span className="budget-label">Alisveris Butcesi:</span>
                    <span className="budget-value">₺{shoppingBudget.toFixed(2)}</span>
                  </div>
                  <div className="remaining-amount">
                    <span className="amount-label">Kalan:</span>
                    <span className={`amount-value ${remainingFromShopping >= 0 ? 'positive' : 'negative'}`}>
                      ₺{remainingFromShopping.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Gelirden Kalan */}
              <div className="remaining-item">
                <div className="remaining-header">
                  <div className="remaining-icon income-icon">💰</div>
                  <h3 className="remaining-title">Gelirden Kalan</h3>
                </div>
                <div className="remaining-content">
                  <div className="remaining-budget">
                    <span className="budget-label">Toplam Gelir:</span>
                    <span className="budget-value">₺{income.toFixed(2)}</span>
                  </div>
                  <div className="remaining-amount">
                    <span className="amount-label">Kalan:</span>
                    <span className={`amount-value ${remainingFromIncome >= 0 ? 'positive' : 'negative'}`}>
                      ₺{remainingFromIncome.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Birikmis Para Yonetimi */}
        <section 
          className="savings-section modern-card" 
          ref={el => cardsRef.current[5] = el}
          onMouseEnter={() => handleCardHover({current: cardsRef.current[5]}, true)}
          onMouseLeave={() => handleCardHover({current: cardsRef.current[5]}, false)}
        >
          <div className="card-header">
            <h2 className="section-title">
              <span className="title-icon">🏦</span>
              Birikmis Para Yonetimi
            </h2>
          </div>
          <div className="card-content">
            <div className="savings-grid">
              <div className="savings-item">
                <div className="savings-header">
                  <div className="savings-icon">💎</div>
                  <h3 className="savings-title">Birikmis Para</h3>
                </div>
                <div className="savings-content">
                  <div className="savings-breakdown">
                    <div className="savings-detail">
                      <span className="detail-label">Alisveristen:</span>
                      <span className="detail-value">₺{accumulatedSavings.fromShopping.toFixed(2)}</span>
                    </div>
                    <div className="savings-detail">
                      <span className="detail-label">Gelirden:</span>
                      <span className="detail-value">₺{accumulatedSavings.fromIncome.toFixed(2)}</span>
                    </div>
                    <div className="savings-total">
                      <span className="total-label">Toplam Birikmis:</span>
                      <span className="total-value">
                        ₺{(accumulatedSavings.fromShopping + accumulatedSavings.fromIncome).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="savings-actions">
                <div className="action-buttons">
                  <button 
                    className="action-btn primary-btn"
                    onClick={addSavingsToNextCalculation}
                    disabled={remainingFromShopping === 0 && remainingFromIncome === 0}
                  >
                    <span className="btn-icon">💾</span>
                    <span className="btn-text">Kalan Parayi Biriktir</span>
                  </button>
                  
                  <button 
                    className="action-btn success-btn"
                    onClick={addSavingsToIncome}
                    disabled={(accumulatedSavings.fromShopping + accumulatedSavings.fromIncome) === 0}
                  >
                    <span className="btn-icon">💰</span>
                    <span className="btn-text">Birikmis Parayi Gelire Ekle</span>
                  </button>
                  
                  <button 
                    className="action-btn danger-btn"
                    onClick={resetSavings}
                    disabled={(accumulatedSavings.fromShopping + accumulatedSavings.fromIncome) === 0}
                  >
                    <span className="btn-icon">🔄</span>
                    <span className="btn-text">Birikmis Parayi Sifirla</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="app-footer modern-card" ref={el => cardsRef.current[6] = el}>
        <div className="footer-content">
          <p>💡 Verileriniz tarayicinizda guvenle saklanir</p>
          <div className="footer-decoration"></div>
        </div>
      </footer>
    </div>
  );
}

export default App;