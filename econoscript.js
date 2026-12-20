const gameState = {
            quarter: 1,
            year: 1,
            gdp: 2940.0, 
            gdpGrowthRate: 2.1, 
            cpiInflation: 2.2, 
            unemploymentRate: 5.6, 
            bocRate: 3.50, 
            usFedRate: 4.00, 
            debtToGdp: 62.0, 
            nationalDebt: 1822.0, 
            budgetDeficit: 18.5, 
            cadToUsd: 0.752, 
            tradeBalance: 6.2, 
            oilPrice: 82.0, 
            publicApproval: 58, 
            carbonPrice: 30, 
            
            // Baseline Taxes
            pit: 22, 
            cit: 13, 
            gst: 5,  
            
            capGainsRate: 40,
            smallBizTax: 8.0,
            migrationInflow: 80, 

            // 10 NEW CONFIGURABLE METRICS
            propTaxRate: 1.2,        // 1. Property Tax Assessment Base (%)
            infraMultiplier: 1.4,    // 2. Federal Infrastructure Multiplier (x)
            cleanItcRate: 15,        // 3. Clean Energy Investment Tax Credit (%)
            royaltyRate: 8.5,        // 4. Resource Royalty Rate (%)
            wealthTaxRate: 0.5,      // 5. Wealth Tax (%)
            bankLevyRate: 0.15,      // 6. Bank Financial Transactions Levy (%)
            tariffBaseRate: 2.0,     // 7. Import Tariff Base Rate (%)
            unionPowerIndex: 50,     // 8. Union Bargaining Power Index (10-100)
            rdRebateRate: 12,        // 9. Federal R&D Innovation Rebate (%)
            fdiIncentiveRate: 6.0,   // 10. FDI Capital Incentive Rate (%)

            funding: {
                health: 85.0,
                education: 48.0,
                research: 16.0,
                police: 28.0,
                transport: 30.0,
                environment: 10.0,
                housing: 20.0,
                veterans: 14.0,
                childcare: 15.0
            },

            defense: {
                troops: 71.5,
                reserves: 3.2,
                cyber: 2.5,
                air: 4.8,
                naval: 3.6,
                norad: 2.1,
                interceptorProd: 250,
                hypersonicProd: 80,
                missileStockpile: 2450
            },

            nptCompliant: true,
            
            // FINANCIAL SPREADSHEET & STRUCTURAL DEFICIT ENGINE STATE
            spreadsheetEngine: {
                accountBalance: 1000.0,
                structuralDeficit: 0.0,
                baseInterestRate: 0.15, // 15% per quarter
                itemBaselines: {},
                itemDurations: {},      // tracks how many quarters each item has been increased
                history: []             // array of quarterly sheet records
            },

            // NUCLEAR PROGRAM ENGINE STATE MATRIX
            nuclear: {
                state: 'uninitiated',
                feasibilityQuarterCount: 0,
                constructionQuarterCount: 0,
                fundingApproved: false,
                quarterlyProgramCost: 1.5,
                stockpile: {
                    tactical: 0,
                    thermonuclear: 0,
                    cobalt: 0
                }
            },

            reserveRatio: 3.0,
            monetaryLagQueue: [3.50, 3.50, 3.50], 
            bondRiskSpread: 0.0, 
            
            industries: {
                oil_gas: { name: "1. Oil, Gas & Mining", output: 360, duty: 1.5, exportTax: 1.0, subsidy: 10.0, exoneration: false, pricePerTon: 880 },
                auto_mfg: { name: "2. Automotive & Heavy Mfg", output: 300, duty: 2.5, exportTax: 0.0, subsidy: 12.0, exoneration: false, pricePerTon: 1420 },
                tech_ai: { name: "3. Tech, AI & Software", output: 280, duty: 0.5, exportTax: 0.0, subsidy: 16.0, exoneration: true, pricePerTon: 3300 },
                real_estate: { name: "4. Real Estate & Construction", output: 410, duty: 0.0, exportTax: 0.0, subsidy: 3.0, exoneration: false, pricePerTon: 2150 },
                agri_food: { name: "5. Agriculture & Food Processing", output: 150, duty: 3.0, exportTax: 0.5, subsidy: 8.0, exoneration: false, pricePerTon: 460 },
                finance_bank: { name: "6. Banking & Financial Services", output: 380, duty: 0.0, exportTax: 0.0, subsidy: 2.0, exoneration: false, pricePerTon: 5100 },
                aerospace: { name: "7. Aerospace & Defense", output: 125, duty: 1.0, exportTax: 1.0, subsidy: 18.0, exoneration: true, pricePerTon: 7800 },
                forestry: { name: "8. Forestry & Wood Products", output: 100, duty: 2.0, exportTax: 1.5, subsidy: 5.0, exoneration: false, pricePerTon: 390 },
                pharma_bio: { name: "9. Pharmaceuticals & Biotech", output: 135, duty: 1.0, exportTax: 0.0, subsidy: 14.0, exoneration: false, pricePerTon: 6300 },
                clean_energy: { name: "10. Clean Energy & Renewables", output: 110, duty: 1.0, exportTax: 0.0, subsidy: 15.0, exoneration: false, pricePerTon: 970 },
                telecom: { name: "11. Telecommunications & Media", output: 185, duty: 0.0, exportTax: 0.0, subsidy: 2.0, exoneration: false, pricePerTon: 2450 },
                tourism: { name: "12. Tourism & Hospitality", output: 125, duty: 0.0, exportTax: 0.0, subsidy: 5.0, exoneration: false, pricePerTon: 1120 },
                fisheries: { name: "13. Fisheries & Aquaculture", output: 70, duty: 2.5, exportTax: 1.0, subsidy: 3.0, exoneration: false, pricePerTon: 740 },
                shipping_log: { name: "14. Shipping, Rail & Logistics", output: 160, duty: 0.5, exportTax: 0.0, subsidy: 9.0, exoneration: false, pricePerTon: 1280 },
                chemicals: { name: "15. Chemicals & Plastics", output: 180, duty: 1.5, exportTax: 0.5, subsidy: 6.0, exoneration: false, pricePerTon: 1620 }
            },

            ftas: {
                usmca: {
                    name: "USMCA (North America)",
                    region: "North America",
                    active: true,
                    allyScore: 95,
                    negotiationProgress: 100,
                    requiredRounds: 2,
                    tariffCutPct: 99,
                    rulesOfOrigin: "Strict Auto & Steel Regional Value Content",
                    sectors: ["auto_mfg", "oil_gas", "agri_food"],
                    retaliationRisk: 0.85,
                    bonus: "Tariff-free automotive & energy access",
                    tradeValue: 12.5
                },
                ceta: {
                    name: "CETA (European Union)",
                    region: "Europe",
                    active: true,
                    allyScore: 85,
                    negotiationProgress: 100,
                    requiredRounds: 3,
                    tariffCutPct: 98,
                    rulesOfOrigin: "EU Geographical Indications & Origin Quotas",
                    sectors: ["agri_food", "pharma_bio", "shipping_log"],
                    retaliationRisk: 0.55,
                    bonus: "98% industrial tariff elimination",
                    tradeValue: 5.2
                },
                uk_fta: {
                    name: "UK-Canada Continuity FTA",
                    region: "Europe",
                    active: true,
                    allyScore: 90,
                    negotiationProgress: 100,
                    requiredRounds: 2,
                    tariffCutPct: 97,
                    rulesOfOrigin: "Cumulation Rules & Financial Services Passporting",
                    sectors: ["finance_bank", "aerospace", "agri_food"],
                    retaliationRisk: 0.45,
                    bonus: "Preserved bilateral financial trade",
                    tradeValue: 3.8
                },
                cptpp: {
                    name: "CPTPP (Indo-Pacific)",
                    region: "Indo-Pacific",
                    active: true,
                    allyScore: 80,
                    negotiationProgress: 100,
                    requiredRounds: 3,
                    tariffCutPct: 95,
                    rulesOfOrigin: "Regional Cumulation & Digital Trade Standards",
                    sectors: ["agri_food", "fisheries", "tech_ai"],
                    retaliationRisk: 0.50,
                    bonus: "Access to Japan, Australia & Vietnam",
                    tradeValue: 4.5
                },
                germany_pact: {
                    name: "German-Canadian Industrial Accord",
                    region: "Europe",
                    active: true,
                    allyScore: 85,
                    negotiationProgress: 100,
                    requiredRounds: 2,
                    tariffCutPct: 92,
                    rulesOfOrigin: "Green Hydrogen Certification & Battery Supply Traceability",
                    sectors: ["clean_energy", "auto_mfg", "chemicals"],
                    retaliationRisk: 0.40,
                    bonus: "Hydrogen and critical minerals export corridor",
                    tradeValue: 3.0
                },
                aukus_minerals: {
                    name: "AUKUS Defense & Mineral Pact",
                    region: "Indo-Pacific",
                    active: true,
                    allyScore: 92,
                    negotiationProgress: 100,
                    requiredRounds: 2,
                    tariffCutPct: 94,
                    rulesOfOrigin: "Trusted Defense Supply Chain & Rare-Earth Origin Audit",
                    sectors: ["aerospace", "oil_gas", "tech_ai"],
                    retaliationRisk: 0.60,
                    bonus: "Enhanced naval tech & defense manufacturing sharing",
                    tradeValue: 2.5
                },
                latin_trade: {
                    name: "Pacific Alliance FTA (Chile, Peru, Colombia)",
                    region: "Latin America",
                    active: false,
                    allyScore: 60,
                    negotiationProgress: 20,
                    requiredRounds: 3,
                    tariffCutPct: 88,
                    rulesOfOrigin: "Copper & Lithium Concentrate Origin Thresholds",
                    sectors: ["oil_gas", "agri_food", "shipping_log"],
                    retaliationRisk: 0.25,
                    bonus: "Latin American mining & tech corridors",
                    tradeValue: 2.0
                },
                india_cepa: {
                    name: "India-Canada CEPA",
                    region: "South Asia",
                    active: false,
                    allyScore: 55,
                    negotiationProgress: 15,
                    requiredRounds: 4,
                    tariffCutPct: 82,
                    rulesOfOrigin: "Pulse & Fertilizer Quotas + IT Services Mobility",
                    sectors: ["tech_ai", "agri_food", "pharma_bio"],
                    retaliationRisk: 0.35,
                    bonus: "Expanded tech services & agricultural exports",
                    tradeValue: 3.5
                },
                afcfta: {
                    name: "African Continental FTA (AfCFTA Partner)",
                    region: "Africa",
                    active: false,
                    allyScore: 45,
                    negotiationProgress: 10,
                    requiredRounds: 4,
                    tariffCutPct: 78,
                    rulesOfOrigin: "Pan-African Value-Add & Infrastructure Co-Financing",
                    sectors: ["oil_gas", "shipping_log", "clean_energy"],
                    retaliationRisk: 0.20,
                    bonus: "Access to emerging African mineral & trade hubs",
                    tradeValue: 2.2
                },
                mercosur: {
                    name: "MERCOSUR-Canada Strategic Trade Pact",
                    region: "South America",
                    active: false,
                    allyScore: 50,
                    negotiationProgress: 15,
                    requiredRounds: 4,
                    tariffCutPct: 80,
                    rulesOfOrigin: "Beef/Soy Safeguards & Potash/Machinery Parity",
                    sectors: ["agri_food", "auto_mfg", "chemicals"],
                    retaliationRisk: 0.30,
                    bonus: "Agricultural tariff offsets & industrial machinery exports",
                    tradeValue: 2.8
                },
                asean: {
                    name: "ASEAN Economic Alliance",
                    region: "Southeast Asia",
                    active: false,
                    allyScore: 65,
                    negotiationProgress: 25,
                    requiredRounds: 3,
                    tariffCutPct: 87,
                    rulesOfOrigin: "ASEAN 40% Regional Value Content & Semiconductor Assembly",
                    sectors: ["tech_ai", "telecom", "shipping_log"],
                    retaliationRisk: 0.35,
                    bonus: "Southeast Asian semiconductor & manufacturing pipeline",
                    tradeValue: 3.2
                },
                japan_bilateral: {
                    name: "Japan-Canada Digital & Agri Protocol",
                    region: "Indo-Pacific",
                    active: false,
                    allyScore: 84,
                    negotiationProgress: 35,
                    requiredRounds: 2,
                    tariffCutPct: 93,
                    rulesOfOrigin: "Cross-Border Data Free Flow & LNG/Canola Quotas",
                    sectors: ["tech_ai", "agri_food", "clean_energy"],
                    retaliationRisk: 0.35,
                    bonus: "Accelerated clean ammonia, canola & digital services access",
                    tradeValue: 3.4
                },
                south_korea: {
                    name: "Canada-South Korea EV & Battery FTA",
                    region: "Indo-Pacific",
                    active: false,
                    allyScore: 78,
                    negotiationProgress: 30,
                    requiredRounds: 3,
                    tariffCutPct: 91,
                    rulesOfOrigin: "Cathode/Precursor Mineral Origin & EV Tariff Phase-Out",
                    sectors: ["auto_mfg", "clean_energy", "chemicals"],
                    retaliationRisk: 0.40,
                    bonus: "Joint EV battery gigafactory & shipbuilding supply chain",
                    tradeValue: 3.1
                },
                switzerland_efta: {
                    name: "Canada-EFTA (Switzerland, Norway, Iceland)",
                    region: "Europe",
                    active: false,
                    allyScore: 86,
                    negotiationProgress: 40,
                    requiredRounds: 2,
                    tariffCutPct: 95,
                    rulesOfOrigin: "Precision Machinery, Biotech & Maritime Standards",
                    sectors: ["pharma_bio", "finance_bank", "fisheries"],
                    retaliationRisk: 0.25,
                    bonus: "Duty-free precision instruments, biotech & North Atlantic trade",
                    tradeValue: 2.6
                },
                uae_cepa: {
                    name: "Canada-UAE Gulf Trade & Logistics CEPA",
                    region: "Middle East",
                    active: false,
                    allyScore: 62,
                    negotiationProgress: 20,
                    requiredRounds: 3,
                    tariffCutPct: 89,
                    rulesOfOrigin: "Port Re-Export Rules, Clean Grid & Sovereign Investment",
                    sectors: ["shipping_log", "clean_energy", "finance_bank"],
                    retaliationRisk: 0.25,
                    bonus: "Gulf maritime hub access & sovereign capital co-investment",
                    tradeValue: 2.9
                },
                nordic_arctic: {
                    name: "Nordic-Arctic Clean & Icebreaker Corridor",
                    region: "Arctic / Europe",
                    active: false,
                    allyScore: 88,
                    negotiationProgress: 35,
                    requiredRounds: 2,
                    tariffCutPct: 92,
                    rulesOfOrigin: "Polar-Class Vessel & Subsea Cable Provenance",
                    sectors: ["shipping_log", "clean_energy", "telecom"],
                    retaliationRisk: 0.30,
                    bonus: "Shared Arctic transit corridors, hydro & polar telecom links",
                    tradeValue: 2.3
                },
                caricom: {
                    name: "Canada-CARICOM Caribbean Trade Pact",
                    region: "Caribbean",
                    active: false,
                    allyScore: 74,
                    negotiationProgress: 30,
                    requiredRounds: 2,
                    tariffCutPct: 90,
                    rulesOfOrigin: "Food Security, Tourism Services & Renewable Microgrids",
                    sectors: ["agri_food", "tourism", "finance_bank"],
                    retaliationRisk: 0.20,
                    bonus: "Preferential Caribbean banking, agri-exports & tourism flow",
                    tradeValue: 1.8
                },
                israel_cifta: {
                    name: "Canada-Israel CIFTA Innovation Upgrade",
                    region: "Middle East",
                    active: false,
                    allyScore: 72,
                    negotiationProgress: 25,
                    requiredRounds: 3,
                    tariffCutPct: 88,
                    rulesOfOrigin: "Dual-Use Cybersecurity, Agri-Tech & R&D IP Rules",
                    sectors: ["tech_ai", "pharma_bio", "agri_food"],
                    retaliationRisk: 0.30,
                    bonus: "Expanded cybersecurity R&D & high-tech commercialization",
                    tradeValue: 1.9
                },
                taiwan_fipa: {
                    name: "Canada-Taiwan Supply Chain & Investment Pact",
                    region: "Indo-Pacific",
                    active: false,
                    allyScore: 68,
                    negotiationProgress: 20,
                    requiredRounds: 3,
                    tariffCutPct: 84,
                    rulesOfOrigin: "Foundry Wafer Packaging & Critical Mineral Safeguards",
                    sectors: ["tech_ai", "telecom", "clean_energy"],
                    retaliationRisk: 0.45,
                    bonus: "Resilient semiconductor packaging & bilateral investment protection",
                    tradeValue: 2.7
                },
                central_america: {
                    name: "Central America & Andean Trade Expansion",
                    region: "Latin America",
                    active: false,
                    allyScore: 63,
                    negotiationProgress: 20,
                    requiredRounds: 3,
                    tariffCutPct: 86,
                    rulesOfOrigin: "Textile Cumulation, Forestry & Mining Standards",
                    sectors: ["forestry", "agri_food", "oil_gas"],
                    retaliationRisk: 0.20,
                    bonus: "Lower tariffs on forestry, mining equipment & tropical goods",
                    tradeValue: 2.1
                },
                oceania_pacific: {
                    name: "Australia & New Zealand Goods & Services Pact",
                    region: "Oceania",
                    active: false,
                    allyScore: 89,
                    negotiationProgress: 40,
                    requiredRounds: 2,
                    tariffCutPct: 96,
                    rulesOfOrigin: "Mutual Recognition of Standards & Critical Minerals",
                    sectors: ["oil_gas", "agri_food", "finance_bank"],
                    retaliationRisk: 0.25,
                    bonus: "Streamlined mining, dairy/agri & professional mobility",
                    tradeValue: 2.4
                },
                global_green_steel: {
                    name: "Global Low-Carbon Steel & Aluminum Club",
                    region: "Multilateral",
                    active: false,
                    allyScore: 76,
                    negotiationProgress: 25,
                    requiredRounds: 3,
                    tariffCutPct: 85,
                    rulesOfOrigin: "Verified Embodied Carbon Intensity Cap",
                    sectors: ["auto_mfg", "real_estate", "clean_energy"],
                    retaliationRisk: 0.35,
                    bonus: "Tariff exemption on low-emission steel, aluminum & EV inputs",
                    tradeValue: 3.6
                }
            },

            associations: {
                un_core: { name: "United Nations Core Budget", funded: true, cost: 4.5, desc: "Mandatory UN membership dues. Opting out tanks global standing & approval.", approvalImpact: 8, gdpImpact: 0.1, bondRisk: 0.15 },
                un_climate: { name: "UN Climate Adaptation Fund", funded: false, cost: 8.0, desc: "Multilateral climate grants. Funding boosts environmental approval & clean tech output.", approvalImpact: 5, gdpImpact: 0.15, bondRisk: 0.05 },
                who: { name: "World Health Organization", funded: true, cost: 3.2, desc: "Global health surveillance and standards. Opting out hurts public trust.", approvalImpact: 6, gdpImpact: 0.08, bondRisk: 0.05 },
                nato: { name: "NATO Collective Defense Alliance", funded: true, cost: 14.5, desc: "Transatlantic security and intelligence sharing. Defunding causes severe diplomatic backlash.", approvalImpact: 10, gdpImpact: 0.25, bondRisk: 0.35 },
                WEF: { name: "World Economic Forum Partnership", funded: false, cost: 2.0, desc: "Global economic policy forums.", approvalImpact: 3, gdpImpact: 0.05, bondRisk: 0.0 },
                commonwealth: { name: "Commonwealth of Nations", funded: true, cost: 2.5, desc: "Diplomatic and legislative cooperation across member states.", approvalImpact: 4, gdpImpact: 0.05, bondRisk: 0.02 },
                wto: { name: "World Trade Organization (WTO)", funded: true, cost: 3.0, desc: "Global trade dispute resolution and tariff arbitration. Opting out raises export barriers.", approvalImpact: 7, gdpImpact: 0.3, bondRisk: 0.2 },
                arctic_council: { name: "Arctic Council Sovereignty Framework", funded: true, cost: 5.0, desc: "Multi-nation polar defense, icebreaking coordination & environmental monitoring.", approvalImpact: 6, gdpImpact: 0.12, bondRisk: 0.1 },
                iea: { name: "International Energy Agency (IEA)", funded: true, cost: 2.8, desc: "Global oil reserves balancing and energy market stabilization.", approvalImpact: 5, gdpImpact: 0.1, bondRisk: 0.05 },
                cyber_coalition: { name: "Global AI & Cyber Security Coalition", funded: true, cost: 4.0, desc: "Bilateral defense against state-sponsored cyber offensives.", approvalImpact: 5, gdpImpact: 0.15, bondRisk: 0.08 }
            },

            history: {
                labels: ["Y1 Q1"],
                gdpGrowth: [2.1],
                inflation: [2.2],
                bocRate: [3.50],
                debtGdp: [62.0]
            },
            logs: []
        };

        let consecutiveZeroApprovalQuarters = 0;
        let macroChartObj = null;
        let financeChartObj = null;

        /* --- WEB AUDIO API SYNTHESIZER ENGINE --- */
        const audioEngine = {
            ctx: null,
            enabled: true,
            lastSliderTickTime: 0,

            ensureContext() {
                if (!this.enabled) return null;
                if (!this.ctx) {
                    const AudioCtx = window.AudioContext || window.webkitAudioContext;
                    if (AudioCtx) {
                        this.ctx = new AudioCtx();
                    }
                }
                if (this.ctx && this.ctx.state === 'suspended') {
                    this.ctx.resume().catch(() => {});
                }
                return this.ctx;
            },

            playTone(freq, endFreq, duration, type = 'sine', volume = 0.08, delay = 0) {
                const ctx = this.ensureContext();
                if (!ctx) return;

                const now = ctx.currentTime + delay;
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();

                osc.type = type;
                osc.frequency.setValueAtTime(freq, now);
                if (endFreq !== null && endFreq !== freq) {
                    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
                }

                gain.gain.setValueAtTime(0.0001, now);
                gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.02, duration * 0.2));
                gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

                osc.connect(gain);
                gain.connect(ctx.destination);

                osc.start(now);
                osc.stop(now + duration + 0.02);
            },

            playNoise(duration, volume = 0.06, filterFreq = 900, delay = 0) {
                const ctx = this.ensureContext();
                if (!ctx) return;

                const sampleRate = ctx.sampleRate;
                const length = Math.max(1, Math.floor(sampleRate * duration));
                const buffer = ctx.createBuffer(1, length, sampleRate);
                const data = buffer.getChannelData(0);
                for (let i = 0; i < length; i++) {
                    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.45));
                }

                const src = ctx.createBufferSource();
                src.buffer = buffer;

                const filter = ctx.createBiquadFilter();
                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(filterFreq, ctx.currentTime + delay);

                const gain = ctx.createGain();
                gain.gain.setValueAtTime(volume, ctx.currentTime + delay);
                gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + duration);

                src.connect(filter);
                filter.connect(gain);
                gain.connect(ctx.destination);

                src.start(ctx.currentTime + delay);
            },

            click() {
                this.playTone(620, 440, 0.055, 'triangle', 0.05);
            },

            tabSwitch() {
                this.playTone(520, 780, 0.08, 'sine', 0.055);
            },

            sliderTick() {
                const nowMs = performance.now();
                if (nowMs - this.lastSliderTickTime < 45) return;
                this.lastSliderTickTime = nowMs;
                this.playTone(340, 390, 0.025, 'sine', 0.025);
            },

            quarterAdvance() {
                this.playTone(440, 554.37, 0.12, 'triangle', 0.07, 0);
                this.playTone(554.37, 659.25, 0.14, 'triangle', 0.07, 0.09);
                this.playTone(659.25, 880, 0.22, 'sine', 0.08, 0.18);
            },

            ftaNegotiate() {
                this.playTone(480, 620, 0.11, 'sine', 0.06, 0);
                this.playTone(620, 540, 0.11, 'triangle', 0.05, 0.11);
            },

            ftaSuccess() {
                this.playTone(523.25, 523.25, 0.14, 'triangle', 0.08, 0);
                this.playTone(659.25, 659.25, 0.14, 'triangle', 0.08, 0.12);
                this.playTone(783.99, 1046.5, 0.28, 'sine', 0.09, 0.24);
            },

            ftaAlert() {
                this.playTone(310, 195, 0.22, 'sawtooth', 0.06, 0);
                this.playTone(235, 155, 0.28, 'sawtooth', 0.06, 0.16);
            },

            aiPulse() {
                this.playTone(740, 980, 0.09, 'sine', 0.05, 0);
                this.playTone(980, 1240, 0.09, 'sine', 0.05, 0.08);
            },

            nukeAlarm() {
                this.playTone(880, 620, 0.22, 'sawtooth', 0.07, 0);
                this.playTone(880, 620, 0.22, 'sawtooth', 0.07, 0.26);
            },

            nukeLaunch() {
                this.playNoise(1.4, 0.12, 1400, 0);
                this.playTone(110, 420, 1.3, 'sawtooth', 0.08, 0.05);
            },

            nukeDetonation() {
                this.playNoise(2.6, 0.22, 480, 0);
                this.playTone(95, 28, 1.8, 'sine', 0.18, 0);
            },

            nukeAbort() {
                this.playTone(520, 140, 0.35, 'triangle', 0.08, 0);
            },

            gameOver() {
                this.playTone(392.0, 349.23, 0.25, 'triangle', 0.08, 0);
                this.playTone(349.23, 311.13, 0.25, 'triangle', 0.08, 0.24);
                this.playTone(293.66, 196.0, 0.55, 'sawtooth', 0.07, 0.48);
            }
        };

        function toggleWebAudio() {
            audioEngine.enabled = !audioEngine.enabled;
            const btn = document.getElementById('audio-toggle-btn');
            const icon = document.getElementById('audio-toggle-icon');
            const label = document.getElementById('audio-toggle-label');

            if (audioEngine.enabled) {
                audioEngine.ensureContext();
                audioEngine.playTone(587.33, 880, 0.14, 'sine', 0.07);
                if (btn) btn.className = 'px-2.5 py-1.5 bg-slate-800/90 hover:bg-slate-700 text-emerald-400 border border-slate-700 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer';
                if (icon) icon.className = 'fa-solid fa-volume-high';
                if (label) label.innerText = 'Audio On';
            } else {
                if (btn) btn.className = 'px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-400 border border-slate-800 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer';
                if (icon) icon.className = 'fa-solid fa-volume-xmark';
                if (label) label.innerText = 'Muted';
            }
        }

        // --- SAVE / LOAD & PORTABLE THUMB TAB SYSTEM ---
        function saveGameToStorage() {
            try {
                localStorage.setItem('econmaster_save_v55', JSON.stringify(gameState));
            } catch (e) {
                console.error("Save error:", e);
            }
        }

        function loadGameFromStorage() {
            try {
                const saved = localStorage.getItem('econmaster_save_v55');
                if (saved) {
                    const parsed = JSON.parse(saved);
                    const defaultFtas = Object.assign({}, gameState.ftas);
                    Object.assign(gameState, parsed);
                    gameState.ftas = Object.assign({}, defaultFtas, parsed.ftas || {});
                    return true;
                }
            } catch (e) {
                console.error("Load error:", e);
            }
            return false;
        }

        function openThumbTabModal() {
            audioEngine.click();
            document.getElementById('thumb-tab-modal').classList.remove('hidden');
        }

        function closeThumbTabModal() {
            audioEngine.click();
            document.getElementById('thumb-tab-modal').classList.add('hidden');
        }

        function exportGameSave() {
            audioEngine.ftaSuccess();
            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(gameState, null, 2));
            const dlAnchorElem = document.createElement('a');
            dlAnchorElem.setAttribute("href", dataStr);
            dlAnchorElem.setAttribute("download", `EconoMaster_Save_Y${gameState.year}_Q${gameState.quarter}.json`);
            document.body.appendChild(dlAnchorElem);
            dlAnchorElem.click();
            dlAnchorElem.remove();
            logNews('PORTABLE THUMB TAB', 'Game state successfully exported as a Portable JSON save file.', 'success');
        }

        function importGameSave(event) {
            const file = event.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const imported = JSON.parse(e.target.result);
                    if (imported && imported.quarter && imported.year) {
                        const defaultFtas = Object.assign({}, gameState.ftas);
                        Object.assign(gameState, imported);
                        gameState.ftas = Object.assign({}, defaultFtas, imported.ftas || {});
                        saveGameToStorage();
                        refreshAllUI();
                        closeThumbTabModal();
                        audioEngine.ftaSuccess();
                        logNews('PORTABLE THUMB TAB', 'Game state successfully imported from JSON save file!', 'success');
                    } else {
                        audioEngine.ftaAlert();
                        alert('Invalid save file format.');
                    }
                } catch (err) {
                    audioEngine.ftaAlert();
                    alert('Error parsing JSON save file.');
                }
            };
            reader.readAsText(file);
        }

        function forceResetGame() {
            audioEngine.click();
            if (confirm("Are you sure you want to forcefully reset the game and wipe saved memory?")) {
                localStorage.removeItem('econmaster_save_v55');
                location.reload();
            }
        }

        function resetGameToDefault() {
            audioEngine.click();
            localStorage.removeItem('econmaster_save_v55');
            location.reload();
        }

        function triggerGameOver(reasonText) {
            audioEngine.gameOver();
            document.getElementById('game-over-reason').innerText = reasonText;
            document.getElementById('game-over-modal').classList.remove('hidden');
        }

        function refreshAllUI() {
            document.getElementById('current-quarter-display').innerText = `Year ${gameState.year} - Q${gameState.quarter}`;
            renderKPIs();
            renderFundingSliders();
            renderIndustries();
            renderFtas();
            renderAssociations();
            updatePolicies();
            updateDefensePolicy();
            updateNuclearBannerUI();
            renderFinancialSpreadsheet();
            initCharts();
        }

        function initCharts() {
            try {
                const ctxMacro = document.getElementById('macroChart').getContext('2d');
                if (macroChartObj) macroChartObj.destroy();
                macroChartObj = new Chart(ctxMacro, {
                    type: 'line',
                    data: {
                        labels: gameState.history.labels,
                        datasets: [
                            {
                                label: 'GDP Growth (%)',
                                data: gameState.history.gdpGrowth,
                                borderColor: '#38bdf8',
                                backgroundColor: 'rgba(56, 189, 248, 0.1)',
                                borderWidth: 2,
                                fill: true,
                                tension: 0.3
                            },
                            {
                                label: 'Inflation (%)',
                                data: gameState.history.inflation,
                                borderColor: '#f59e0b',
                                backgroundColor: 'transparent',
                                borderWidth: 2,
                                borderDash: [4, 4],
                                tension: 0.3
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { labels: { color: '#94a3b8', font: { size: 10 } } } },
                        scales: {
                            x: { ticks: { color: '#64748b', font: { size: 9 } }, grid: { color: '#1e293b' } },
                            y: { ticks: { color: '#64748b', font: { size: 9 } }, grid: { color: '#1e293b' } }
                        }
                    }
                });

                const ctxFinance = document.getElementById('financeChart').getContext('2d');
                if (financeChartObj) financeChartObj.destroy();
                financeChartObj = new Chart(ctxFinance, {
                    type: 'line',
                    data: {
                        labels: gameState.history.labels,
                        datasets: [
                            {
                                label: 'Bond Yield (%)',
                                data: gameState.history.bocRate,
                                borderColor: '#10b981',
                                backgroundColor: 'transparent',
                                borderWidth: 2,
                                tension: 0.2
                            },
                            {
                                label: 'Debt-to-GDP (%)',
                                data: gameState.history.debtGdp,
                                borderColor: '#f43f5e',
                                backgroundColor: 'transparent',
                                borderWidth: 2,
                                tension: 0.2
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { labels: { color: '#94a3b8', font: { size: 10 } } } },
                        scales: {
                            x: { ticks: { color: '#64748b', font: { size: 9 } }, grid: { color: '#1e293b' } },
                            y: { ticks: { color: '#64748b', font: { size: 9 } }, grid: { color: '#1e293b' } }
                        }
                    }
                });
            } catch (err) {
                console.error("Chart initialization error fallback triggered:", err);
            }
        }

        function switchTab(tabId) {
            audioEngine.tabSwitch();
            document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
            const target = document.getElementById(`tab-${tabId}`);
            if (target) target.classList.remove('hidden');

            document.querySelectorAll('#nav-tabs button').forEach(btn => btn.classList.remove('active'));
            if (typeof event !== 'undefined' && event && event.currentTarget && event.currentTarget.closest('#nav-tabs')) {
                event.currentTarget.classList.add('active');
            } else {
                const matchingBtn = document.querySelector(`#nav-tabs button[onclick="switchTab('${tabId}')"]`);
                if (matchingBtn) matchingBtn.classList.add('active');
            }

            if (tabId === 'dashboard') {
                setTimeout(() => {
                    if (macroChartObj) macroChartObj.resize();
                    if (financeChartObj) financeChartObj.resize();
                }, 50);
            } else if (tabId === 'spreadsheet') {
                renderFinancialSpreadsheet();
            }
        }

        function updatePolicies() {
            try {
                audioEngine.sliderTick();
                gameState.pit = parseFloat(document.getElementById('slider-pit').value) || 22;
                gameState.cit = parseFloat(document.getElementById('slider-cit').value) || 13;
                gameState.gst = parseFloat(document.getElementById('slider-gst').value) || 5;
                gameState.carbonPrice = parseFloat(document.getElementById('slider-carbon').value) || 30;

                gameState.capGainsRate = parseFloat(document.getElementById('slider-capgains').value) || 40;
                gameState.bocRate = parseFloat(document.getElementById('slider-boc-rate').value) || 3.50;
                gameState.reserveRatio = parseFloat(document.getElementById('slider-reserve').value) || 3.0;

                gameState.propTaxRate = parseFloat(document.getElementById('slider-prop-tax').value) || 1.2;
                gameState.infraMultiplier = parseFloat(document.getElementById('slider-infra-mult').value) || 1.4;
                gameState.cleanItcRate = parseFloat(document.getElementById('slider-clean-itc').value) || 15;
                gameState.royaltyRate = parseFloat(document.getElementById('slider-royalty-rate').value) || 8.5;
                gameState.wealthTaxRate = parseFloat(document.getElementById('slider-wealth-tax').value) || 0.5;
                gameState.bankLevyRate = parseFloat(document.getElementById('slider-bank-levy').value) || 0.15;
                gameState.tariffBaseRate = parseFloat(document.getElementById('slider-tariff-base').value) || 2.0;
                gameState.unionPowerIndex = parseFloat(document.getElementById('slider-union-power').value) || 50;
                gameState.rdRebateRate = parseFloat(document.getElementById('slider-rd-rebate').value) || 12;
                gameState.fdiIncentiveRate = parseFloat(document.getElementById('slider-fdi-incentive').value) || 6.0;

                document.getElementById('val-pit').innerText = gameState.pit + '%';
                document.getElementById('val-cit').innerText = gameState.cit + '%';
                document.getElementById('val-gst').innerText = gameState.gst + '%';
                document.getElementById('val-carbon').innerText = '$' + gameState.carbonPrice;
                document.getElementById('val-capgains').innerText = gameState.capGainsRate + '%';
                document.getElementById('val-boc-rate').innerText = gameState.bocRate.toFixed(2) + '%';
                document.getElementById('val-reserve').innerText = gameState.reserveRatio.toFixed(1) + '%';

                document.getElementById('val-prop-tax').innerText = gameState.propTaxRate.toFixed(1) + '%';
                document.getElementById('val-infra-mult').innerText = gameState.infraMultiplier.toFixed(1) + 'x';
                document.getElementById('val-clean-itc').innerText = gameState.cleanItcRate + '%';
                document.getElementById('val-royalty-rate').innerText = gameState.royaltyRate.toFixed(1) + '%';
                document.getElementById('val-wealth-tax').innerText = gameState.wealthTaxRate.toFixed(2) + '%';
                document.getElementById('val-bank-levy').innerText = gameState.bankLevyRate.toFixed(2) + '%';
                document.getElementById('val-tariff-base').innerText = gameState.tariffBaseRate.toFixed(1) + '%';
                document.getElementById('val-union-power').innerText = gameState.unionPowerIndex;
                document.getElementById('val-rd-rebate').innerText = gameState.rdRebateRate + '%';
                document.getElementById('val-fdi-incentive').innerText = gameState.fdiIncentiveRate.toFixed(1) + '%';

                gameState.industries.clean_energy.subsidy = 10 + (gameState.cleanItcRate * 0.5);
                gameState.industries.tech_ai.subsidy = 10 + (gameState.rdRebateRate * 0.6);
                gameState.industries.oil_gas.exportTax = gameState.royaltyRate * 0.1;
                gameState.cadToUsd = parseFloat((0.72 + (gameState.fdiIncentiveRate * 0.005) - (gameState.wealthTaxRate * 0.01)).toFixed(3));

            } catch (err) {
                console.error("Policy update error:", err);
            }
        }

        function updateFunding(category, val) {
            audioEngine.sliderTick();
            gameState.funding[category] = parseFloat(val) || 0;
            const displayEl = document.getElementById(`val-fund-${category}`);
            if (displayEl) {
                displayEl.innerText = '$' + parseFloat(val).toFixed(1) + 'B';
            }
            updateTotalOutlays();
        }

        function updateDefensePolicy() {
            audioEngine.sliderTick();
            gameState.defense.troops = parseFloat(document.getElementById('slider-dnd-troops').value) || 71.5;
            gameState.defense.reserves = parseFloat(document.getElementById('slider-dnd-reserves').value) || 3.2;
            gameState.defense.cyber = parseFloat(document.getElementById('slider-dnd-cyber').value) || 2.5;
            gameState.defense.air = parseFloat(document.getElementById('slider-dnd-air').value) || 4.8;
            gameState.defense.naval = parseFloat(document.getElementById('slider-dnd-naval').value) || 3.6;
            gameState.defense.norad = parseFloat(document.getElementById('slider-dnd-norad').value) || 2.1;
            gameState.defense.interceptorProd = parseInt(document.getElementById('slider-dnd-interceptor').value) || 250;
            gameState.defense.hypersonicProd = parseInt(document.getElementById('slider-dnd-hypersonic').value) || 80;

            document.getElementById('val-dnd-troops').innerText = gameState.defense.troops.toFixed(1) + 'K';
            document.getElementById('val-dnd-reserves').innerText = '$' + gameState.defense.reserves.toFixed(1) + 'B/qtr';
            document.getElementById('val-dnd-cyber').innerText = '$' + gameState.defense.cyber.toFixed(1) + 'B/qtr';
            document.getElementById('val-dnd-air').innerText = '$' + gameState.defense.air.toFixed(1) + 'B/qtr';
            document.getElementById('val-dnd-naval').innerText = '$' + gameState.defense.naval.toFixed(1) + 'B/qtr';
            document.getElementById('val-dnd-norad').innerText = '$' + gameState.defense.norad.toFixed(1) + 'B/qtr';

            document.getElementById('val-dnd-interceptor').innerText = gameState.defense.interceptorProd + ' / qtr';
            document.getElementById('val-dnd-hypersonic').innerText = gameState.defense.hypersonicProd + ' / qtr';

            document.getElementById('dnd-personnel-val').innerText = (gameState.defense.troops * 1000).toLocaleString();
            
            gameState.industries.aerospace.output = 120 + ((gameState.defense.interceptorProd + gameState.defense.hypersonicProd) * 0.15);

            const totalDef = getTotalDefenseCost();
            document.getElementById('total-defense-display').innerText = '$' + totalDef.toFixed(1) + 'B / qtr';
            updateTotalOutlays();
        }

        function toggleNptStatus() {
            gameState.nptCompliant = !gameState.nptCompliant;
            const btn = document.getElementById('npt-toggle-btn');
            const display = document.getElementById('npt-status-display');

            if (gameState.nptCompliant) {
                audioEngine.ftaSuccess();
                btn.className = 'px-3 py-1.5 rounded text-xs font-bold transition cursor-pointer bg-emerald-950 text-emerald-400 border border-emerald-800 hover:bg-emerald-900';
                btn.innerHTML = '<i class="fa-solid fa-check-double mr-1"></i> Ratified & Compliant';
                display.innerText = 'Signatory (Compliant)';
                display.className = 'text-xs font-bold text-emerald-400';
                gameState.publicApproval += 2;
                for (const f in gameState.ftas) {
                    gameState.ftas[f].allyScore = Math.min(100, gameState.ftas[f].allyScore + 4);
                }
                renderFtas();
                logNews('DIPLOMACY', 'Canada reaffirmed full compliance with the Non-Proliferation Treaty (NPT). IAEA relations normalized and FTA counterparty trust improved (+4 ally score).', 'success');
            } else {
                audioEngine.ftaAlert();
                btn.className = 'px-3 py-1.5 rounded text-xs font-bold transition cursor-pointer bg-rose-950 text-rose-400 border border-rose-800 hover:bg-rose-900';
                btn.innerHTML = '<i class="fa-solid fa-triangle-exclamation mr-1"></i> Treaty Withdrawn';
                display.innerText = 'Withdrawn (Unsanctioned)';
                display.className = 'text-xs font-bold text-rose-400';
                gameState.publicApproval -= 4;
                for (const f in gameState.ftas) {
                    gameState.ftas[f].allyScore = Math.max(10, gameState.ftas[f].allyScore - 8);
                }
                renderFtas();
                logNews('SECURITY ALERT', 'Canada suspended participation in the Non-Proliferation Treaty (NPT). Sovereign defense capabilities expanded under international scrutiny (-8 FTA ally score).', 'alert');
            }
        }

        /* --- NUCLEAR PROGRAM CONSOLE ENGINE LOGIC & FALLOUT --- */
        function openNuclearModal() {
            audioEngine.nukeAlarm();
            renderNuclearConsole();
            document.getElementById('nuclear-modal').classList.remove('hidden');
        }

        function closeNuclearModal() {
            audioEngine.click();
            document.getElementById('nuclear-modal').classList.add('hidden');
        }

        function startNuclearFeasibility() {
            audioEngine.nukeAlarm();
            gameState.nuclear.state = 'feasibility_active';
            gameState.nuclear.feasibilityQuarterCount = 0;
            logNews('NUCLEAR CONSOLE', 'Sovereign Nuclear Feasibility Analysis initiated. Defense scientists & engineers assessing centrifuges & warhead design over 6 quarters.', 'alert');
            renderNuclearConsole();
            updateNuclearBannerUI();
        }

        function confirmNuclearFundingChoice(proceed) {
            if (proceed) {
                audioEngine.nukeAlarm();
                gameState.nuclear.state = 'construction_active';
                gameState.nuclear.fundingApproved = true;
                gameState.nuclear.constructionQuarterCount = 0;
                if (gameState.nptCompliant) {
                    toggleNptStatus();
                }
                logNews('NUCLEAR CONSOLE', 'SOVEREIGN DECISION: Cabinet approved $1.5B/qtr nuclear weapons development program. 12-quarter construction timeline launched!', 'alert');
                
                for (const f in gameState.ftas) {
                    gameState.ftas[f].allyScore = Math.max(10, gameState.ftas[f].allyScore - 15);
                }
                renderFtas();
            } else {
                audioEngine.click();
                gameState.nuclear.state = 'uninitiated';
                gameState.nuclear.feasibilityQuarterCount = 0;
                gameState.nuclear.fundingApproved = false;
                logNews('NUCLEAR CONSOLE', 'Sovereign decision: Feasibility analysis shelved. Canada declined $1.5B/qtr nuclear weapons investment.', 'info');
            }
            renderNuclearConsole();
            updateNuclearBannerUI();
        }

        function dismantleWarhead(type) {
            if (gameState.nuclear.stockpile[type] > 0) {
                audioEngine.ftaSuccess();
                gameState.nuclear.stockpile[type]--;
                gameState.publicApproval = Math.min(100, gameState.publicApproval + 3);
                
                for (const f in gameState.ftas) {
                    gameState.ftas[f].allyScore = Math.min(100, gameState.ftas[f].allyScore + 4);
                }
                
                logNews('NUCLEAR DISMANTLEMENT', `1x ${type.toUpperCase()} nuclear warhead dismantled under international oversight. Public approval increased (+3%) & FTA ally standings restored!`, 'success');
                renderFtas();
                renderKPIs();
                renderNuclearConsole();
            }
        }

        /* --- DYNAMIC CANVAS DEPLOYMENT ANIMATION OVERLAY ENGINE --- */
        let nukeAnimId = null;
        let pendingWarheadDeploymentType = null;

        function deployNuclearWarhead(type) {
            if (gameState.nuclear.stockpile[type] > 0) {
                pendingWarheadDeploymentType = type;
                closeNuclearModal();
                launchNuclearDeploymentAnimation(type);
            }
        }

        function executeNuclearFalloutLogic(type) {
            if (gameState.nuclear.stockpile[type] > 0) {
                gameState.nuclear.stockpile[type]--;
            }
            gameState.publicApproval = 0;
            gameState.gdpGrowthRate = parseFloat((gameState.gdpGrowthRate - 8.5).toFixed(2));
            gameState.gdp = gameState.gdp * 0.90; 
            gameState.cpiInflation = parseFloat((gameState.cpiInflation + 12.5).toFixed(2)); 
            gameState.unemploymentRate = parseFloat((gameState.unemploymentRate + 4.5).toFixed(2));
            
            gameState.tradeBalance -= 25.0;
            for (const f in gameState.ftas) {
                gameState.ftas[f].active = false;
                gameState.ftas[f].negotiationProgress = 0;
                gameState.ftas[f].allyScore = 0;
            }
            for (const a in gameState.associations) {
                gameState.associations[a].funded = false;
            }
            
            consecutiveZeroApprovalQuarters = 4; 
            logNews('GLOBAL CATASTROPHE // NUCLEAR FALLOUT', `CRITICAL APOCALYPTIC EVENT: 1x ${type.toUpperCase()} WARHEAD DEPLOYED! Radioactive fallout, global trade embargoes, financial market collapse (-10% GDP), and total diplomatic severance triggered!`, 'alert');
            
            renderFtas();
            renderAssociations();
            renderKPIs();
            renderNuclearConsole();
            checkGameOver();
        }

        function abortNuclearDeployment() {
            audioEngine.nukeAbort();
            if (nukeAnimId) {
                cancelAnimationFrame(nukeAnimId);
                nukeAnimId = null;
            }
            const overlay = document.getElementById('nuke-deployment-overlay');
            overlay.classList.add('hidden');
            document.body.classList.remove('animate-nuke-shake');
            pendingWarheadDeploymentType = null;
            logNews('LAUNCH ABORTED', 'Nuclear warhead launch sequence aborted by sovereign command. Missile auto-destruct triggered safety disarm.', 'info');
        }

        function launchNuclearDeploymentAnimation(type) {
            audioEngine.nukeLaunch();
            const overlay = document.getElementById('nuke-deployment-overlay');
            const canvas = document.getElementById('nuke-canvas');
            const ctx = canvas.getContext('2d');
            const hudTitle = document.getElementById('nuke-hud-title');
            const hudStatus = document.getElementById('nuke-hud-status');
            const hudAlt = document.getElementById('nuke-hud-alt');
            const hudTimer = document.getElementById('nuke-hud-timer');

            hudTitle.innerText = `STRATEGIC DEPLOYMENT // ${type.toUpperCase()} WARHEAD`;
            overlay.classList.remove('hidden');

            let width = canvas.width = window.innerWidth;
            let height = canvas.height = window.innerHeight;

            const resizeHandler = () => {
                width = canvas.width = window.innerWidth;
                height = canvas.height = window.innerHeight;
            };
            window.addEventListener('resize', resizeHandler);

            const startTime = performance.now();
            const totalDuration = 10000;
            let detonationSoundPlayed = false;

            const shrapnel = [];
            const cloudSparks = [];
            const glassCracks = [];
            
            const impactX = width * 0.5;
            const impactY = height * 0.88;

            for (let i = 0; i < 22; i++) {
                const angle = (Math.PI * 2 * (i / 22)) + ((Math.random() - 0.5) * 0.3);
                const segments = [];
                let currX = impactX;
                let currY = impactY;
                const length = Math.random() * (Math.max(width, height) * 0.7) + 150;
                let stepCount = Math.floor(Math.random() * 5) + 4;
                
                for (let s = 0; s < stepCount; s++) {
                    const stepLen = length / stepCount;
                    const subAngle = angle + ((Math.random() - 0.5) * 0.4);
                    currX += Math.cos(subAngle) * stepLen;
                    currY += Math.sin(subAngle) * stepLen;
                    segments.push({ x: currX, y: currY });
                }
                glassCracks.push(segments);
            }

            let missilePos = { x: -50, y: height * 0.25 };
            let missileTrail = [];

            function animate(now) {
                const elapsed = now - startTime;
                const secondsLeft = Math.max(0, (10 - (elapsed / 1000))).toFixed(1);
                hudTimer.innerText = `${secondsLeft}s`;

                ctx.fillStyle = 'rgba(2, 6, 23, 0.4)';
                ctx.fillRect(0, 0, width, height);

                if (elapsed < 3500) {
                    const p1 = elapsed / 3500;
                    missilePos.x = -50 + (width * 0.65 + 50) * p1;
                    missilePos.y = height * 0.25 + (Math.sin(p1 * Math.PI * 2) * 20);
                    
                    hudStatus.innerText = "TRANS-ATMOSPHERIC CRUISE";
                    hudStatus.className = "text-amber-400 font-bold";
                    hudAlt.innerText = `${Math.round(42000 - (p1 * 12000))} M`;

                } else if (elapsed >= 3500 && elapsed < 5000) {
                    const p2 = (elapsed - 3500) / 1500;
                    const startX = width * 0.65;
                    const startY = height * 0.25;

                    missilePos.x = startX + (impactX - startX) * p2;
                    missilePos.y = startY + (impactY - startY) * Math.pow(p2, 2.5);

                    hudStatus.innerText = "TERMINAL RE-ENTRY // DIVE VECTOR LOCK";
                    hudStatus.className = "text-rose-500 font-black animate-pulse";
                    hudAlt.innerText = `${Math.round(30000 * (1 - p2))} M`;

                } else if (elapsed >= 5000 && elapsed < 8500) {
                    if (!detonationSoundPlayed) {
                        audioEngine.nukeDetonation();
                        detonationSoundPlayed = true;
                    }
                    hudStatus.innerText = "SOVEREIGN GROUND DETONATION";
                    hudStatus.className = "text-rose-600 font-black";
                    hudAlt.innerText = "0 M (SURFACE DETONATION)";
                    
                    if (elapsed < 5800) {
                        document.body.classList.add('animate-nuke-shake');
                    } else {
                        document.body.classList.remove('animate-nuke-shake');
                    }

                    if (shrapnel.length === 0) {
                        for (let i = 0; i < 90; i++) {
                            const angle = Math.random() * Math.PI * 2;
                            const speed = Math.random() * 18 + 6;
                            shrapnel.push({
                                x: impactX,
                                y: impactY,
                                vx: Math.cos(angle) * speed,
                                vy: Math.sin(angle) * speed - (Math.random() * 8),
                                size: Math.random() * 6 + 2,
                                rot: Math.random() * Math.PI,
                                vRot: (Math.random() - 0.5) * 0.3
                            });
                        }
                    }

                    for (let i = 0; i < 4; i++) {
                        cloudSparks.push({
                            x: impactX + (Math.random() - 0.5) * 120,
                            y: impactY - (Math.random() * 80),
                            vx: (Math.random() - 0.5) * 4,
                            vy: -Math.random() * 6 - 2,
                            size: Math.random() * 4 + 1,
                            life: 1.0
                        });
                    }
                } else {
                    hudStatus.innerText = "WARHEAD IMPACT COMPLETE";
                }

                if (elapsed < 5000) {
                    missileTrail.push({ x: missilePos.x, y: missilePos.y, alpha: 1.0 });
                    if (missileTrail.length > 35) missileTrail.shift();

                    ctx.beginPath();
                    for (let i = 0; i < missileTrail.length; i++) {
                        const pt = missileTrail[i];
                        ctx.strokeStyle = `rgba(249, 115, 22, ${i / missileTrail.length})`;
                        ctx.lineWidth = (i / missileTrail.length) * 8;
                        if (i === 0) ctx.moveTo(pt.x, pt.y);
                        else ctx.lineTo(pt.x, pt.y);
                    }
                    ctx.stroke();

                    ctx.save();
                    ctx.translate(missilePos.x, missilePos.y);
                    
                    let missileAngle = (elapsed < 3500) ? 0.15 : Math.atan2(impactY - missilePos.y, impactX - missilePos.x);
                    ctx.rotate(missileAngle);

                    const bodyGrad = ctx.createLinearGradient(-30, 0, 30, 0);
                    bodyGrad.addColorStop(0, '#475569');
                    bodyGrad.addColorStop(0.5, '#cbd5e1');
                    bodyGrad.addColorStop(1, '#ef4444');

                    ctx.fillStyle = bodyGrad;
                    ctx.beginPath();
                    ctx.moveTo(35, 0);
                    ctx.lineTo(-25, -7);
                    ctx.lineTo(-35, -7);
                    ctx.lineTo(-35, 7);
                    ctx.lineTo(-25, 7);
                    ctx.closePath();
                    ctx.fill();

                    const flameGlow = ctx.createRadialGradient(-35, 0, 2, -35, 0, 25);
                    flameGlow.addColorStop(0, 'rgba(255, 255, 255, 1)');
                    flameGlow.addColorStop(0.3, 'rgba(249, 115, 22, 0.9)');
                    flameGlow.addColorStop(1, 'rgba(239, 68, 68, 0)');
                    ctx.fillStyle = flameGlow;
                    ctx.beginPath();
                    ctx.arc(-35, 0, 25, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.restore();
                }

                if (elapsed >= 5000) {
                    const blastTime = elapsed - 5000;
                    const blastProgress = Math.min(1.0, blastTime / 3500);

                    ctx.save();
                    const shockRadius = blastProgress * (Math.max(width, height) * 0.9);
                    const shockGrad = ctx.createRadialGradient(impactX, impactY, shockRadius * 0.7, impactX, impactY, shockRadius);
                    shockGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
                    shockGrad.addColorStop(0.8, `rgba(251, 146, 60, ${1.0 - blastProgress})`);
                    shockGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');

                    ctx.fillStyle = shockGrad;
                    ctx.beginPath();
                    ctx.arc(impactX, impactY, shockRadius, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();

                    const cloudHeight = Math.min(height * 0.6, blastProgress * height * 0.65);
                    const capY = impactY - cloudHeight;
                    const capRadius = Math.min(width * 0.35, blastProgress * width * 0.4);

                    const stemGrad = ctx.createLinearGradient(impactX - capRadius * 0.3, impactY, impactX + capRadius * 0.3, impactY);
                    stemGrad.addColorStop(0, 'rgba(15, 23, 42, 0.9)');
                    stemGrad.addColorStop(0.3, 'rgba(239, 68, 68, 0.85)');
                    stemGrad.addColorStop(0.7, 'rgba(245, 158, 11, 0.85)');
                    stemGrad.addColorStop(1, 'rgba(15, 23, 42, 0.9)');

                    ctx.fillStyle = stemGrad;
                    ctx.beginPath();
                    ctx.moveTo(impactX - capRadius * 0.15, impactY);
                    ctx.lineTo(impactX - capRadius * 0.35, capY + 30);
                    ctx.lineTo(impactX + capRadius * 0.35, capY + 30);
                    ctx.lineTo(impactX + capRadius * 0.15, impactY);
                    ctx.closePath();
                    ctx.fill();

                    const capGrad = ctx.createRadialGradient(impactX, capY, 10, impactX, capY, capRadius);
                    capGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
                    capGrad.addColorStop(0.3, 'rgba(249, 115, 22, 0.85)');
                    capGrad.addColorStop(0.65, 'rgba(225, 29, 72, 0.7)');
                    capGrad.addColorStop(1, 'rgba(30, 41, 59, 0.85)');

                    ctx.fillStyle = capGrad;
                    ctx.beginPath();
                    ctx.ellipse(impactX, capY, capRadius, capRadius * 0.55, 0, 0, Math.PI * 2);
                    ctx.fill();

                    for (let s of shrapnel) {
                        s.x += s.vx;
                        s.y += s.vy;
                        s.vy += 0.2;
                        s.rot += s.vRot;

                        ctx.save();
                        ctx.translate(s.x, s.y);
                        ctx.rotate(s.rot);
                        ctx.fillStyle = '#f87171';
                        ctx.fillRect(-s.size / 2, -s.size / 2, s.size, s.size * 1.5);
                        ctx.restore();
                    }

                    for (let i = cloudSparks.length - 1; i >= 0; i--) {
                        let sp = cloudSparks[i];
                        sp.x += sp.vx;
                        sp.y += sp.vy;
                        sp.life -= 0.015;
                        if (sp.life <= 0) {
                            cloudSparks.splice(i, 1);
                            continue;
                        }
                        ctx.fillStyle = `rgba(254, 240, 138, ${sp.life})`;
                        ctx.beginPath();
                        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
                        ctx.fill();
                    }

                    ctx.save();
                    ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
                    ctx.shadowColor = 'rgba(239, 68, 68, 0.9)';
                    ctx.shadowBlur = 8;
                    ctx.lineWidth = 1.8;

                    for (let crack of glassCracks) {
                        ctx.beginPath();
                        ctx.moveTo(impactX, impactY);
                        for (let pt of crack) {
                            ctx.lineTo(pt.x, pt.y);
                        }
                        ctx.stroke();
                    }
                    ctx.restore();
                }

                if (elapsed < totalDuration) {
                    nukeAnimId = requestAnimationFrame(animate);
                } else {
                    nukeAnimId = null;
                    window.removeEventListener('resize', resizeHandler);
                    document.body.classList.remove('animate-nuke-shake');
                    overlay.classList.add('hidden');
                    
                    if (pendingWarheadDeploymentType) {
                        executeNuclearFalloutLogic(pendingWarheadDeploymentType);
                        pendingWarheadDeploymentType = null;
                    }
                }
            }

            nukeAnimId = requestAnimationFrame(animate);
        }

        function updateNuclearBannerUI() {
            const badge = document.getElementById('nuke-status-badge');
            const desc = document.getElementById('nuke-status-desc');
            const btnText = document.getElementById('nuke-btn-text');
            const st = gameState.nuclear.state;

            if (st === 'uninitiated') {
                badge.innerText = 'UNINITIATED';
                badge.className = 'text-[10px] font-black tracking-widest px-2 py-0.5 rounded bg-rose-600 text-white animate-pulse';
                desc.innerText = 'Start acquiring Weapons of Mass Destruction with full strategic capabilities.';
                btnText.innerText = 'Start Feasibility Analysis';
            } else if (st === 'feasibility_active') {
                badge.innerText = `FEASIBILITY (${gameState.nuclear.feasibilityQuarterCount}/6 Qtrs)`;
                badge.className = 'text-[10px] font-black tracking-widest px-2 py-0.5 rounded bg-amber-600 text-white animate-pulse';
                desc.innerText = 'Sovereign scientists evaluating centrifuges, heavy water reactors & delivery vector designs.';
                btnText.innerText = 'View Progress';
            } else if (st === 'feasibility_complete') {
                badge.innerText = 'DECISION REQUIRED';
                badge.className = 'text-[10px] font-black tracking-widest px-2 py-0.5 rounded bg-purple-600 text-white animate-bounce';
                desc.innerText = 'Feasibility Analysis Complete! Cabinet decision required on $1.5B/qtr funding.';
                btnText.innerText = 'Open Decision Sheet';
            } else if (st === 'construction_active') {
                badge.innerText = `BUILDING (${gameState.nuclear.constructionQuarterCount}/12 Qtrs)`;
                badge.className = 'text-[10px] font-black tracking-widest px-2 py-0.5 rounded bg-rose-700 text-white animate-pulse';
                desc.innerText = 'Enrichment facilities & warhead manufacturing underway ($1.5B/qtr outlay).';
                btnText.innerText = 'View Construction Status';
            } else if (st === 'stockpile_unlocked') {
                const totalWarheads = gameState.nuclear.stockpile.tactical + gameState.nuclear.stockpile.thermonuclear + gameState.nuclear.stockpile.cobalt;
                badge.innerText = `ACTIVE STOCKPILE (${totalWarheads} WARHEADS)`;
                badge.className = 'text-[10px] font-black tracking-widest px-2 py-0.5 rounded bg-emerald-600 text-white';
                desc.innerText = 'Sovereign Nuclear Deterrent active! Manage stockpile, deployment & dismantlement.';
                btnText.innerText = 'Open Stockpile & Inventory';
            }
        }

        function renderNuclearConsole() {
            const body = document.getElementById('nuclear-console-body');
            const badge = document.getElementById('nuke-modal-phase-badge');
            const st = gameState.nuclear.state;

            if (st === 'uninitiated') {
                badge.innerText = 'DEFAULT SCREEN // UNINITIATED';
                badge.className = 'text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-rose-600 text-white';
                
                body.innerHTML = `
                    <div class="relative bg-slate-950 border-2 border-rose-900/60 rounded-xl p-8 flex flex-col items-center justify-center text-center space-y-5 overflow-hidden shadow-2xl">
                        <div class="absolute inset-0 hazard-bg opacity-30"></div>
                        <div class="relative z-10 w-24 h-24 rounded-full bg-rose-950 border-2 border-rose-500 flex items-center justify-center text-rose-500 text-5xl shadow-xl shadow-rose-900/50 animate-pulse">
                            <i class="fa-solid fa-radiation"></i>
                        </div>
                        <div class="relative z-10 space-y-2 max-w-lg">
                            <h3 class="text-xl font-black text-slate-100 tracking-wider uppercase">Start Acquiring Weapons of Mass Destruction</h3>
                            <p class="text-xs text-slate-300 leading-relaxed">
                                Establish an independent sovereign nuclear triad. Initiating this classified program requires a mandatory <strong class="text-amber-400">6-Quarter Feasibility Analysis</strong> to assess heavy water enrichment, missile warhead miniaturization, and clandestine supply chain logistics.
                            </p>
                        </div>
                        <button onclick="startNuclearFeasibility()" class="relative z-10 px-6 py-3 bg-gradient-to-r from-rose-600 to-red-700 hover:from-rose-500 hover:to-red-600 text-white font-bold rounded-xl text-sm transition shadow-xl cursor-pointer flex items-center gap-2">
                            <i class="fa-solid fa-flask font-bold"></i>
                            <span>Initiate 6-Quarter Feasibility Analysis</span>
                        </button>
                    </div>
                `;
            } else if (st === 'feasibility_active') {
                badge.innerText = `FEASIBILITY IN PROGRESS (${gameState.nuclear.feasibilityQuarterCount}/6 QTRS)`;
                badge.className = 'text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-amber-600 text-white';

                body.innerHTML = `
                    <div class="bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-6 text-center">
                        <div class="w-16 h-16 rounded-full bg-amber-950/60 border border-amber-500 mx-auto flex items-center justify-center text-amber-400 text-3xl animate-spin" style="animation-duration: 6s;">
                            <i class="fa-solid fa-atom"></i>
                        </div>
                        <div class="space-y-2 max-w-md mx-auto">
                            <h4 class="font-bold text-slate-100 text-base">Feasibility Analysis In Progress...</h4>
                            <p class="text-xs text-slate-400">Canadian nuclear scientists and DND engineers are synthesizing enrichment data. Advance turns to complete the 6-quarter evaluation.</p>
                        </div>
                        <div class="w-full bg-slate-800 h-3 rounded-full overflow-hidden max-w-md mx-auto border border-slate-700">
                            <div class="bg-gradient-to-r from-amber-500 to-rose-500 h-full transition-all duration-300" style="width: ${(gameState.nuclear.feasibilityQuarterCount / 6) * 100}%"></div>
                        </div>
                        <span class="text-xs font-mono text-amber-400 font-bold block">${gameState.nuclear.feasibilityQuarterCount} of 6 Quarters Completed</span>
                    </div>
                `;
            } else if (st === 'feasibility_complete') {
                badge.innerText = 'FEASIBILITY COMPLETE // SHEET DECISION';
                badge.className = 'text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-purple-600 text-white';

                body.innerHTML = `
                    <div class="bg-slate-950 border-2 border-purple-600/80 rounded-xl p-6 space-y-6">
                        <div class="border-b border-slate-800 pb-3 flex items-center justify-between">
                            <h4 class="font-bold text-slate-100 text-sm flex items-center gap-2">
                                <i class="fa-solid fa-scroll text-purple-400"></i> FEASIBILITY ANALYSIS EXECUTIVE SHEET
                            </h4>
                            <span class="text-[10px] bg-purple-950 text-purple-300 border border-purple-800 px-2 py-0.5 rounded font-bold">TOP SECRET REPORT</span>
                        </div>
                        <div class="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-3 text-xs text-slate-300 leading-relaxed">
                            <p><strong class="text-purple-400">Analysis Summary:</strong> Canada possesses sufficient domestic uranium reserves (Saskatchewan Basin) and CANDU heavy-water reactor infrastructure to fabricate weapon-grade Plutonium-239 and Enriched Uranium-235.</p>
                            <div class="p-3 bg-purple-950/40 border border-purple-800/60 rounded-lg text-purple-200 font-bold text-center">
                                "Would you like to proceed with funding worth $1.5b of your economy per quarter towards your nuclear program?"
                            </div>
                            <p class="text-[11px] text-slate-400 italic">* Proceeding launches a 12-quarter warhead construction program. Rejecting shelving the program and returns to the default UI screen.</p>
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <button onclick="confirmNuclearFundingChoice(true)" class="py-3 bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-500 hover:to-purple-500 text-white font-bold rounded-xl text-xs transition shadow-lg cursor-pointer flex items-center justify-center gap-2">
                                <i class="fa-solid fa-check-double"></i>
                                <span>YES — Commit $1.5B/qtr (12 Qtr Build)</span>
                            </button>
                            <button onclick="confirmNuclearFundingChoice(false)" class="py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl text-xs transition cursor-pointer flex items-center justify-center gap-2">
                                <i class="fa-solid fa-xmark"></i>
                                <span>NO — Cancel Program</span>
                            </button>
                        </div>
                    </div>
                `;
            } else if (st === 'construction_active') {
                badge.innerText = `FABRICATION IN PROGRESS (${gameState.nuclear.constructionQuarterCount}/12 QTRS)`;
                badge.className = 'text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-rose-700 text-white';

                body.innerHTML = `
                    <div class="bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-6 text-center">
                        <div class="w-16 h-16 rounded-full bg-rose-950/60 border border-rose-500 mx-auto flex items-center justify-center text-rose-500 text-3xl animate-pulse">
                            <i class="fa-solid fa-industry"></i>
                        </div>
                        <div class="space-y-2 max-w-md mx-auto">
                            <h4 class="font-bold text-slate-100 text-base">Centrifuges & Warhead Fabrication Active</h4>
                            <p class="text-xs text-slate-400">Consuming $1.5B/quarter from sovereign outlays. Enriching core isotopes and assembling initial warhead stockpiles over 12 quarters.</p>
                        </div>
                        <div class="w-full bg-slate-800 h-3 rounded-full overflow-hidden max-w-md mx-auto border border-slate-700">
                            <div class="bg-gradient-to-r from-purple-600 via-rose-600 to-amber-500 h-full transition-all duration-300" style="width: ${(gameState.nuclear.constructionQuarterCount / 12) * 100}%"></div>
                        </div>
                        <div class="flex justify-between items-center max-w-md mx-auto text-xs font-mono text-slate-400">
                            <span>Quarterly Cost: <strong class="text-rose-400">$1.5B</strong></span>
                            <span class="text-amber-400 font-bold">${gameState.nuclear.constructionQuarterCount} of 12 Quarters</span>
                        </div>
                    </div>
                `;
            } else if (st === 'stockpile_unlocked') {
                badge.innerText = 'INVENTORY & STOCKPILE UI // ACTIVE DETERRENT';
                badge.className = 'text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-emerald-600 text-white';

                const totalWarheads = gameState.nuclear.stockpile.tactical + gameState.nuclear.stockpile.thermonuclear + gameState.nuclear.stockpile.cobalt;

                body.innerHTML = `
                    <div class="space-y-4">
                        <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <div>
                                <span class="text-[10px] text-slate-400 font-bold uppercase block">Total Warheads</span>
                                <span class="text-xl font-extrabold text-emerald-400">${totalWarheads} Units</span>
                            </div>
                            <div>
                                <span class="text-[10px] text-slate-400 font-bold uppercase block">Status</span>
                                <span class="text-xs font-bold text-rose-400">Armed & Ready</span>
                            </div>
                            <div>
                                <span class="text-[10px] text-slate-400 font-bold uppercase block">FTA Ally Impact</span>
                                <span class="text-xs font-bold text-amber-400">-15% Penalty</span>
                            </div>
                            <div>
                                <span class="text-[10px] text-slate-400 font-bold uppercase block">Dismantlement Boost</span>
                                <span class="text-xs font-bold text-sky-400">+3% Approval/unit</span>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 flex flex-col justify-between">
                                <div class="space-y-2">
                                    <div class="flex justify-between items-start">
                                        <h5 class="font-bold text-slate-100 text-xs">1. Tactical W80-4 Low-Yield</h5>
                                        <span class="text-[10px] bg-amber-950 text-amber-400 px-1.5 py-0.5 rounded border border-amber-800 font-mono">5.0 kt</span>
                                    </div>
                                    <p class="text-[10px] text-slate-400">Precision theater nuclear warhead. Designed for localized tactical strike vector options.</p>
                                    <div class="text-lg font-black text-amber-400">${gameState.nuclear.stockpile.tactical} <span class="text-xs text-slate-400 font-normal">in stock</span></div>
                                </div>
                                <div class="space-y-1.5 pt-2 border-t border-slate-800">
                                    <button onclick="dismantleWarhead('tactical')" class="w-full py-1.5 bg-emerald-950 hover:bg-emerald-900 text-emerald-400 border border-emerald-800 rounded font-bold text-[11px] transition cursor-pointer">
                                        <i class="fa-solid fa-wrench mr-1"></i> Dismantle (+Approval / Restores FTAs)
                                    </button>
                                    <button onclick="deployNuclearWarhead('tactical')" class="w-full py-1.5 bg-rose-950 hover:bg-rose-900 text-rose-400 border border-rose-800 rounded font-bold text-[11px] transition cursor-pointer">
                                        <i class="fa-solid fa-radiation mr-1"></i> Deploy Warhead (Graphic Sequence)
                                    </button>
                                </div>
                            </div>

                            <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 flex flex-col justify-between">
                                <div class="space-y-2">
                                    <div class="flex justify-between items-start">
                                        <h5 class="font-bold text-slate-100 text-xs">2. Thermonuclear B83 Strategic</h5>
                                        <span class="text-[10px] bg-rose-950 text-rose-400 px-1.5 py-0.5 rounded border border-rose-800 font-mono">1.2 MT</span>
                                    </div>
                                    <p class="text-[10px] text-slate-400">Multi-megaton strategic two-stage hydrogen warhead for total MAD deterrence.</p>
                                    <div class="text-lg font-black text-rose-400">${gameState.nuclear.stockpile.thermonuclear} <span class="text-xs text-slate-400 font-normal">in stock</span></div>
                                </div>
                                <div class="space-y-1.5 pt-2 border-t border-slate-800">
                                    <button onclick="dismantleWarhead('thermonuclear')" class="w-full py-1.5 bg-emerald-950 hover:bg-emerald-900 text-emerald-400 border border-emerald-800 rounded font-bold text-[11px] transition cursor-pointer">
                                        <i class="fa-solid fa-wrench mr-1"></i> Dismantle (+Approval / Restores FTAs)
                                    </button>
                                    <button onclick="deployNuclearWarhead('thermonuclear')" class="w-full py-1.5 bg-rose-950 hover:bg-rose-900 text-rose-400 border border-rose-800 rounded font-bold text-[11px] transition cursor-pointer">
                                        <i class="fa-solid fa-radiation mr-1"></i> Deploy Warhead (Graphic Sequence)
                                    </button>
                                </div>
                            </div>

                            <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 flex flex-col justify-between">
                                <div class="space-y-2">
                                    <div class="flex justify-between items-start">
                                        <h5 class="font-bold text-slate-100 text-xs">3. Doomsday Salted Cobalt-60</h5>
                                        <span class="text-[10px] bg-purple-950 text-purple-400 px-1.5 py-0.5 rounded border border-purple-800 font-mono">Max Fallout</span>
                                    </div>
                                    <p class="text-[10px] text-slate-400">Heavy radiological dirty device engineered to produce long-lasting lethal gamma fallout.</p>
                                    <div class="text-lg font-black text-purple-400">${gameState.nuclear.stockpile.cobalt} <span class="text-xs text-slate-400 font-normal">in stock</span></div>
                                </div>
                                <div class="space-y-1.5 pt-2 border-t border-slate-800">
                                    <button onclick="dismantleWarhead('cobalt')" class="w-full py-1.5 bg-emerald-950 hover:bg-emerald-900 text-emerald-400 border border-emerald-800 rounded font-bold text-[11px] transition cursor-pointer">
                                        <i class="fa-solid fa-wrench mr-1"></i> Dismantle (+Approval / Restores FTAs)
                                    </button>
                                    <button onclick="deployNuclearWarhead('cobalt')" class="w-full py-1.5 bg-rose-950 hover:bg-rose-900 text-rose-400 border border-rose-800 rounded font-bold text-[11px] transition cursor-pointer">
                                        <i class="fa-solid fa-radiation mr-1"></i> Deploy Warhead (Graphic Sequence)
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }
        }

        function getTotalDefenseCost() {
            const missileOutlay = (gameState.defense.interceptorProd * 0.001) + (gameState.defense.hypersonicProd * 0.004);
            const nuclearOutlay = (gameState.nuclear.state === 'construction_active') ? gameState.nuclear.quarterlyProgramCost : 0;
            return gameState.defense.reserves + gameState.defense.cyber + gameState.defense.air + gameState.defense.naval + gameState.defense.norad + (gameState.defense.troops * 0.08) + missileOutlay + nuclearOutlay;
        }

        function updateTotalOutlays() {
            let total = 0;
            for (const key in gameState.funding) {
                total += gameState.funding[key];
            }
            for (const key in gameState.associations) {
                if (gameState.associations[key].funded) {
                    total += gameState.associations[key].cost;
                }
            }
            total += getTotalDefenseCost();
            
            const totalDisplay = document.getElementById('total-funding-display');
            if (totalDisplay) {
                totalDisplay.innerText = '$' + total.toFixed(1) + 'B / qtr';
            }
        }

        function toggleAssociation(key) {
            const assoc = gameState.associations[key];
            if (assoc) {
                assoc.funded = !assoc.funded;
                
                if (assoc.funded) {
                    audioEngine.ftaSuccess();
                    gameState.publicApproval = Math.min(100, gameState.publicApproval + assoc.approvalImpact);
                    gameState.gdpGrowthRate = parseFloat((gameState.gdpGrowthRate + assoc.gdpImpact).toFixed(2));
                    logNews('MULTILATERAL DIPLOMACY', `Canada fully funded & aligned with ${assoc.name}. Sovereign standing and diplomatic approval increased (+${assoc.approvalImpact}% Approval).`, 'success');
                } else {
                    audioEngine.ftaAlert();
                    gameState.publicApproval = Math.max(0, gameState.publicApproval - (assoc.approvalImpact * 1.5));
                    gameState.gdpGrowthRate = parseFloat((gameState.gdpGrowthRate - (assoc.gdpImpact * 1.2)).toFixed(2));
                    gameState.bondRiskSpread = parseFloat((gameState.bondRiskSpread + assoc.bondRisk).toFixed(2));
                    logNews('ASSOCIATION OPT-OUT', `Canada withdrew funding/membership from ${assoc.name}. Diplomatic isolation triggered public approval drop (-${Math.round(assoc.approvalImpact * 1.5)}%) and bond risk spread increase.`, 'alert');
                }

                renderAssociations();
                updateTotalOutlays();
                renderKPIs();
            }
        }

        /* --- UPGRADED REALISTIC FTA NEGOTIATION & RATIFICATION ENGINE --- */
        function applyFtaSectoralEffects(fta, direction = 1) {
            const sectors = Array.isArray(fta.sectors) ? fta.sectors : [];
            const cutFactor = ((fta.tariffCutPct || 85) / 100) * direction;
            sectors.forEach(secKey => {
                const ind = gameState.industries[secKey];
                if (ind) {
                    const outputDelta = parseFloat((fta.tradeValue * 2.4 * cutFactor).toFixed(1));
                    ind.output = Math.max(25, parseFloat((ind.output + outputDelta).toFixed(1)));
                    if (direction > 0) {
                        ind.duty = Math.max(0, parseFloat((ind.duty - 0.35).toFixed(2)));
                    } else {
                        ind.duty = Math.min(25, parseFloat((ind.duty + 0.6).toFixed(2)));
                    }
                }
            });
            renderIndustries();
        }

        function requestToSignFta(key) {
            const fta = gameState.ftas[key];
            if (!fta || fta.active) return;

            audioEngine.ftaNegotiate();
            const btn = document.getElementById(`fta-btn-${key}`);
            if (btn) {
                btn.disabled = true;
                btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin mr-1"></i> Negotiating Round...`;
            }

            setTimeout(() => {
                const allyBias = fta.allyScore || 50;
                const wtoBonus = gameState.associations.wto && gameState.associations.wto.funded ? 8 : -10;
                const nptPenalty = gameState.nptCompliant ? 0 : 20;
                const tariffFriction = Math.max(0, (gameState.tariffBaseRate - 2.0) * 1.5);
                const progressBonus = (fta.negotiationProgress || 0) * 0.35;

                const effectiveReadiness = allyBias + wtoBonus + progressBonus - nptPenalty - tariffFriction;
                const randomRoll = Math.random() * 100;
                const requiredRounds = fta.requiredRounds || 3;
                const stepGain = Math.round(100 / requiredRounds);

                if (randomRoll < effectiveReadiness + 22) {
                    fta.negotiationProgress = Math.min(100, (fta.negotiationProgress || 0) + stepGain);
                    fta.allyScore = Math.min(100, fta.allyScore + 2);

                    if (fta.negotiationProgress >= 100) {
                        fta.active = true;
                        fta.negotiationProgress = 100;
                        const netTradeGain = parseFloat((fta.tradeValue * ((fta.tariffCutPct || 85) / 100)).toFixed(2));
                        gameState.tradeBalance = parseFloat((gameState.tradeBalance + netTradeGain).toFixed(2));
                        gameState.publicApproval = Math.min(100, gameState.publicApproval + 3);
                        gameState.gdpGrowthRate = parseFloat((gameState.gdpGrowthRate + (fta.tradeValue * 0.08)).toFixed(2));
                        gameState.cpiInflation = Math.max(0.1, parseFloat((gameState.cpiInflation - 0.12).toFixed(2)));
                        applyFtaSectoralEffects(fta, 1);
                        audioEngine.ftaSuccess();
                        logNews('FTA RATIFIED', `${fta.name} formally ratified (${fta.tariffCutPct}% tariff liberalization; ${fta.rulesOfOrigin}). Trade balance +$${netTradeGain}B and key export sectors boosted.`, 'success');
                    } else {
                        audioEngine.ftaNegotiate();
                        logNews('FTA NEGOTIATION ROUND', `Constructive round completed on ${fta.name} (${fta.negotiationProgress}% readiness toward ratification). Counterparts reviewing ${fta.rulesOfOrigin}.`, 'info');
                    }
                } else {
                    fta.negotiationProgress = Math.max(0, (fta.negotiationProgress || 0) - 10);
                    fta.allyScore = Math.max(10, fta.allyScore - 2);
                    gameState.publicApproval = Math.max(0, gameState.publicApproval - 1);
                    audioEngine.ftaAlert();
                    logNews('FTA DIPLOMATIC STALEMATE', `Negotiations on ${fta.name} hit friction over ${fta.rulesOfOrigin} and tariff schedules (Readiness: ${fta.negotiationProgress}%).`, 'alert');
                }

                renderFtas();
                renderKPIs();
            }, 900);
        }

        function toggleFta(key) {
            const fta = gameState.ftas[key];
            if (fta) {
                if (fta.active) {
                    audioEngine.ftaAlert();
                    fta.active = false;
                    fta.negotiationProgress = 35;
                    const downturnLoss = fta.tradeValue || 4.0;
                    const retaliationMultiplier = 1.2 + (fta.retaliationRisk || 0.35);
                    const tradeHit = parseFloat((downturnLoss * retaliationMultiplier).toFixed(2));
                    const growthHit = parseFloat((0.45 + (fta.retaliationRisk || 0.35) * 0.7).toFixed(2));
                    const inflationRise = parseFloat((0.25 + (fta.tariffCutPct || 85) * 0.003).toFixed(2));

                    gameState.tradeBalance = parseFloat((gameState.tradeBalance - tradeHit).toFixed(2));
                    gameState.gdpGrowthRate = parseFloat((gameState.gdpGrowthRate - growthHit).toFixed(2));
                    gameState.unemploymentRate = parseFloat((gameState.unemploymentRate + 0.45).toFixed(2));
                    gameState.cpiInflation = parseFloat((gameState.cpiInflation + inflationRise).toFixed(2));
                    gameState.allyScore = (fta.allyScore = Math.max(10, fta.allyScore - 10));
                    gameState.publicApproval = Math.max(0, gameState.publicApproval - 6);
                    applyFtaSectoralEffects(fta, -1);

                    logNews('ECONOMIC DOWNTURN WARNING', `Canada WITHDREW from ${fta.name}! Retaliatory tariffs triggered (-$${tradeHit}B trade balance, -${growthHit}% GDP growth, +${inflationRise}% CPI inflation) and hit linked sectors.`, 'alert');
                    renderFtas();
                    renderKPIs();
                } else {
                    requestToSignFta(key);
                }
            }
        }

        function advanceFtaNegotiationsQuarter() {
            let activeCount = 0;
            let negotiatingCount = 0;
            let sectorExportDividend = 0;

            for (const key in gameState.ftas) {
                const fta = gameState.ftas[key];
                if (fta.active) {
                    activeCount++;
                    sectorExportDividend += (fta.tradeValue * 0.04);
                    // Gradual diplomatic goodwill drift if NPT compliant
                    if (gameState.nptCompliant) {
                        fta.allyScore = Math.min(100, fta.allyScore + 1);
                    }
                } else if ((fta.negotiationProgress || 0) > 0) {
                    negotiatingCount++;
                    const drift = gameState.nptCompliant ? 6 : 2;
                    fta.negotiationProgress = Math.min(100, fta.negotiationProgress + drift);
                    if (fta.negotiationProgress >= 100 && fta.allyScore >= 65) {
                        fta.active = true;
                        const netTradeGain = parseFloat((fta.tradeValue * ((fta.tariffCutPct || 85) / 100)).toFixed(2));
                        gameState.tradeBalance = parseFloat((gameState.tradeBalance + netTradeGain).toFixed(2));
                        applyFtaSectoralEffects(fta, 1);
                        logNews('FTA RATIFIED BY DIPLOMATIC PROGRESS', `Sustained trade talks concluded with ratification of ${fta.name}! Trade balance +$${netTradeGain}B.`, 'success');
                    }
                }
            }

            gameState.tradeBalance = parseFloat((gameState.tradeBalance + sectorExportDividend - (gameState.tariffBaseRate * 0.15)).toFixed(2));
            return { activeCount, negotiatingCount };
        }

        function updateIndustryParam(key, param, val) {
            audioEngine.sliderTick();
            const ind = gameState.industries[key];
            if (!ind) return;

            const oldVal = ind[param];
            ind[param] = parseFloat(val) || 0;
            const diff = ind[param] - oldVal;

            if (param === 'duty') {
                gameState.cpiInflation = parseFloat((gameState.cpiInflation + (diff * 0.05)).toFixed(2));
            } else if (param === 'subsidy') {
                ind.output = Math.max(20, parseFloat((ind.output + (diff * 2.5)).toFixed(1)));
                gameState.gdpGrowthRate = parseFloat((gameState.gdpGrowthRate + (diff * 0.02)).toFixed(2));
            } else if (param === 'exportTax') {
                ind.output = Math.max(20, parseFloat((ind.output - (diff * 1.8)).toFixed(1)));
                gameState.tradeBalance -= (diff * 0.2);
            } else if (param === 'pricePerTon') {
                const pctChange = (diff / oldVal) * 100;
                ind.output = Math.max(20, parseFloat((ind.output * (1 + (pctChange / 200))).toFixed(1)));
                gameState.cpiInflation = Math.max(0.1, parseFloat((gameState.cpiInflation + (pctChange * 0.015)).toFixed(2)));
            }

            renderKPIs();
        }

        function runAiNegotiation() {
            const partner = document.getElementById('ai-nego-partner').value;
            const strategy = document.getElementById('ai-nego-strategy').value;
            const resultBox = document.getElementById('ai-nego-result');
            const fta = gameState.ftas[partner];
            const partnerLabel = fta ? fta.name : partner.toUpperCase();

            audioEngine.aiPulse();
            resultBox.innerHTML = `<i class="fa-solid fa-spinner fa-spin text-purple-400 mr-2"></i> AI neural network calculating trade counter-tactics & origin concessions for ${partnerLabel}...`;
            
            setTimeout(() => {
                let outcomeText = "";
                const randomVariance = Math.random();
                const allyBoost = fta ? ((fta.allyScore - 50) * 0.003) : 0;

                if (fta && !fta.active) {
                    fta.negotiationProgress = Math.min(100, (fta.negotiationProgress || 0) + (strategy === 'balanced' ? 25 : 20));
                }

                if (strategy === 'aggressive') {
                    if (randomVariance + allyBoost > 0.42) {
                        gameState.tradeBalance = parseFloat((gameState.tradeBalance + 2.4).toFixed(2));
                        if (fta) {
                            fta.tariffCutPct = Math.min(100, (fta.tariffCutPct || 85) + 3);
                            if (fta.negotiationProgress >= 85 && !fta.active) {
                                fta.negotiationProgress = 100;
                                fta.active = true;
                                applyFtaSectoralEffects(fta, 1);
                            }
                        }
                        audioEngine.ftaSuccess();
                        outcomeText = `🚀 Aggressive stance paid off! High-level breakthrough with ${partnerLabel}. Trade surplus surged by +$2.4B${fta && fta.active ? ' and FTA ratified!' : '.'}`;
                        logNews('AI TRADE NEGOTIATION', outcomeText, 'success');
                    } else {
                        gameState.tradeBalance = parseFloat((gameState.tradeBalance - 1.0).toFixed(2));
                        if (fta) fta.allyScore = Math.max(10, fta.allyScore - 3);
                        gameState.publicApproval = Math.max(0, gameState.publicApproval - 2);
                        audioEngine.ftaAlert();
                        outcomeText = `⚠️ Aggressive tariff posturing backfired with ${partnerLabel}. Retaliatory duties imposed; surplus reduced by -$1.0B.`;
                        logNews('AI TRADE NEGOTIATION', outcomeText, 'alert');
                    }
                } else if (strategy === 'resource_swap') {
                    gameState.gdpGrowthRate = parseFloat((gameState.gdpGrowthRate + 0.2).toFixed(2));
                    gameState.industries.aerospace.output += 12;
                    gameState.industries.clean_energy.output += 8;
                    if (fta) fta.allyScore = Math.min(100, fta.allyScore + 3);
                    audioEngine.ftaSuccess();
                    outcomeText = `⚡ Critical mineral & clean-tech exchange pact progressed with ${partnerLabel}. Aerospace, clean energy & ally standing boosted.`;
                    logNews('AI TRADE NEGOTIATION', outcomeText, 'success');
                } else if (strategy === 'unpredictable') {
                    if (randomVariance + allyBoost > 0.5) {
                        gameState.tradeBalance = parseFloat((gameState.tradeBalance + 3.5).toFixed(2));
                        if (fta && !fta.active) {
                            fta.negotiationProgress = 100;
                            fta.active = true;
                            applyFtaSectoralEffects(fta, 1);
                        }
                        gameState.publicApproval = Math.min(100, gameState.publicApproval + 3);
                        audioEngine.ftaSuccess();
                        outcomeText = `🎲 High-stakes gamble succeeded! Unpredictable diplomatic maneuvers outmaneuvered negotiators for ${partnerLabel}. +$3.5B trade boost!`;
                        logNews('AI TRADE NEGOTIATION', outcomeText, 'success');
                    } else {
                        gameState.tradeBalance = parseFloat((gameState.tradeBalance - 2.0).toFixed(2));
                        if (fta) fta.negotiationProgress = Math.max(0, (fta.negotiationProgress || 0) - 15);
                        audioEngine.ftaAlert();
                        outcomeText = `💥 High-stakes gamble stalled! Counterparty walked away from the table temporarily on ${partnerLabel}.`;
                        logNews('AI TRADE NEGOTIATION', outcomeText, 'alert');
                    }
                } else {
                    gameState.publicApproval = Math.min(100, gameState.publicApproval + 2);
                    gameState.tradeBalance = parseFloat((gameState.tradeBalance + 1.2).toFixed(2));
                    if (fta) {
                        fta.allyScore = Math.min(100, fta.allyScore + 2);
                        if (fta.negotiationProgress >= 90 && !fta.active) {
                            fta.negotiationProgress = 100;
                            fta.active = true;
                            applyFtaSectoralEffects(fta, 1);
                        }
                    }
                    audioEngine.ftaSuccess();
                    outcomeText = `🤝 Balanced bilateral compromise advanced smoothly with ${partnerLabel}. Trade surplus improved by +$1.2B.`;
                    logNews('AI TRADE NEGOTIATION', outcomeText, 'success');
                }
                resultBox.innerText = outcomeText;
                renderFtas();
                renderIndustries();
                renderKPIs();
            }, 1400);
        }

        function executeDefenseAudit() {
            audioEngine.ftaSuccess();
            gameState.publicApproval = Math.min(100, gameState.publicApproval + 3);
            logNews('DEFENCE AUDIT', `Joint Chiefs of Staff completed readiness review. Missile stockpile stands at ${gameState.defense.missileStockpile} units. Public confidence reinforced.`, 'success');
            alert(`✅ DND Joint Staff Audit complete. Force readiness & missile defense stock verified.`);
        }

        function checkGameOver() {
            if (gameState.publicApproval <= 0) {
                consecutiveZeroApprovalQuarters++;
            } else {
                consecutiveZeroApprovalQuarters = 0;
            }

            if (consecutiveZeroApprovalQuarters >= 4) {
                triggerGameOver("Voter approval remained at 0% for 4 consecutive quarters. Mass general strikes, legislative deadlock, and a constitutional crisis have forced the dissolution of parliament.");
                return true;
            }
            return false;
        }

        /* --- ADVANCED SPREADSHEET & STRUCTURAL DEFICIT CALCULATIONS --- */
        function processFinancialSpreadsheetQuarter(totalEarnings, totalSpending, budgetDeficit) {
            const se = gameState.spreadsheetEngine;
            
            const currentSpendingItems = {};
            for (const k in gameState.funding) {
                currentSpendingItems[`funding_${k}`] = gameState.funding[k];
            }
            for (const k in gameState.defense) {
                if (typeof gameState.defense[k] === 'number' && k !== 'missileStockpile') {
                    currentSpendingItems[`defense_${k}`] = gameState.defense[k];
                }
            }

            if (Object.keys(se.itemBaselines).length === 0) {
                for (const k in currentSpendingItems) {
                    se.itemBaselines[k] = currentSpendingItems[k];
                    se.itemDurations[k] = 0;
                }
            }

            let structuralDeficitAddedThisQtr = 0;
            for (const k in currentSpendingItems) {
                const val = currentSpendingItems[k];
                const base = se.itemBaselines[k] || val;

                if (val > base) {
                    se.itemDurations[k] = (se.itemDurations[k] || 0) + 1;
                    if (se.itemDurations[k] >= 8) {
                        const increaseAmount = val - base;
                        structuralDeficitAddedThisQtr += increaseAmount;
                        se.structuralDeficit += increaseAmount;
                        se.itemBaselines[k] = val;
                        se.itemDurations[k] = 0;
                    }
                } else if (val < base) {
                    se.itemBaselines[k] = val;
                    se.itemDurations[k] = 0;
                }
            }

            const operatingDelta = totalEarnings - totalSpending;
            if (operatingDelta > 0 && se.structuralDeficit > 0) {
                se.structuralDeficit = Math.max(0, se.structuralDeficit - operatingDelta);
            }

            const yearPairsElapsed = Math.floor((((gameState.year - 1) * 4) + gameState.quarter - 1) / 8);
            const currentInterestRate = Math.min(0.60, se.baseInterestRate + (yearPairsElapsed * 0.07));
            
            let structuralInterestAccrued = 0;
            if (se.structuralDeficit > 0) {
                structuralInterestAccrued = se.structuralDeficit * currentInterestRate;
                se.structuralDeficit = Math.min(2500.0, se.structuralDeficit + (structuralInterestAccrued * 0.25));
            }

            se.accountBalance = Math.max(-5000.0, se.accountBalance + (totalEarnings - totalSpending - structuralInterestAccrued));

            if (se.accountBalance <= -5000.0 || se.structuralDeficit >= 2500.0) {
                triggerGameOver("BANKRUPTCY FORCED RESTART: Sovereign account balance plummeted and unchecked structural deficits accrued compounding interest beyond national solvency. Parliament dissolved.");
                return;
            }

            se.history.push({
                period: `Y${gameState.year} Q${gameState.quarter}`,
                earnings: totalEarnings,
                spending: totalSpending,
                budgetDeficit: Math.max(0, budgetDeficit),
                structuralAdded: structuralDeficitAddedThisQtr,
                interestAccrued: structuralInterestAccrued,
                accountBalance: se.accountBalance,
                interestRate: currentInterestRate
            });

            if (se.history.length > 16) {
                se.history.shift();
            }
        }

        function renderFinancialSpreadsheet() {
            const se = gameState.spreadsheetEngine;
            const balanceEl = document.getElementById('spreadsheet-account-balance');
            if (balanceEl) {
                balanceEl.innerText = '$' + se.accountBalance.toFixed(1) + 'B';
                balanceEl.className = `text-sm font-black ${se.accountBalance >= 0 ? 'text-emerald-400' : 'text-rose-400'}`;
            }

            const yearPairsElapsed = Math.floor((((gameState.year - 1) * 4) + gameState.quarter - 1) / 8);
            const currentInterestRate = Math.min(0.60, se.baseInterestRate + (yearPairsElapsed * 0.07));

            document.getElementById('sheet-structural-deficit').innerText = '$' + se.structuralDeficit.toFixed(1) + 'B';
            document.getElementById('sheet-interest-rate').innerText = (currentInterestRate * 100).toFixed(1) + '% / qtr';

            const tbody = document.getElementById('spreadsheet-table-body');
            if (!tbody) return;
            tbody.innerHTML = '';

            if (se.history.length === 0) {
                tbody.innerHTML = `<tr><td colspan="7" class="p-4 text-center text-slate-500">No quarterly spreadsheet data recorded yet. Advance turns to populate.</td></tr>`;
                return;
            }

            let annualEarnings = 0;
            let annualSpending = 0;
            se.history.filter(h => h.period.startsWith(`Y${gameState.year}`)).forEach(h => {
                annualEarnings += h.earnings;
                annualSpending += h.spending;
            });

            document.getElementById('sheet-annual-earnings').innerText = '$' + annualEarnings.toFixed(1) + 'B';
            document.getElementById('sheet-annual-spending').innerText = '$' + annualSpending.toFixed(1) + 'B';

            se.history.slice().reverse().forEach(row => {
                const tr = document.createElement('tr');
                tr.className = 'hover:bg-slate-900/60 transition';
                tr.innerHTML = `
                    <td class="p-3 font-bold text-sky-400">${row.period}</td>
                    <td class="p-3 text-emerald-400">+$${row.earnings.toFixed(1)}B</td>
                    <td class="p-3 text-rose-400">-$${row.spending.toFixed(1)}B</td>
                    <td class="p-3 text-amber-400">$${row.budgetDeficit.toFixed(1)}B</td>
                    <td class="p-3 text-purple-400">+$${row.structuralAdded.toFixed(1)}B</td>
                    <td class="p-3 text-rose-300">+$${row.interestAccrued.toFixed(1)}B <span class="text-[9px] text-slate-500">(${(row.interestRate * 100).toFixed(0)}%)</span></td>
                    <td class="p-3 text-right font-bold ${row.accountBalance >= 0 ? 'text-emerald-400' : 'text-rose-400'}">$${row.accountBalance.toFixed(1)}B</td>
                `;
                tbody.appendChild(tr);
            });
        }

        function advanceQuarter() {
            try {
                audioEngine.quarterAdvance();
                gameState.quarter++;
                if (gameState.quarter > 4) {
                    gameState.quarter = 1;
                    gameState.year++;
                }

                document.getElementById('current-quarter-display').innerText = `Year ${gameState.year} - Q${gameState.quarter}`;

                gameState.defense.missileStockpile += (gameState.defense.interceptorProd + gameState.defense.hypersonicProd);
                document.getElementById('dnd-missile-stockpile').innerText = gameState.defense.missileStockpile.toLocaleString() + ' Units';

                if (gameState.nuclear.state === 'feasibility_active') {
                    gameState.nuclear.feasibilityQuarterCount++;
                    if (gameState.nuclear.feasibilityQuarterCount >= 6) {
                        gameState.nuclear.state = 'feasibility_complete';
                        audioEngine.nukeAlarm();
                        logNews('NUCLEAR CONSOLE', 'Sovereign Nuclear Feasibility Analysis completed after 6 quarters! Cabinet Decision Sheet generated.', 'alert');
                    }
                } else if (gameState.nuclear.state === 'construction_active') {
                    gameState.nuclear.constructionQuarterCount++;
                    gameState.industries.aerospace.output += 8;
                    gameState.industries.chemicals.output += 5;

                    if (gameState.nuclear.constructionQuarterCount >= 12) {
                        gameState.nuclear.state = 'stockpile_unlocked';
                        gameState.nuclear.stockpile.tactical = 3;
                        gameState.nuclear.stockpile.thermonuclear = 2;
                        gameState.nuclear.stockpile.cobalt = 1;
                        audioEngine.nukeAlarm();
                        logNews('NUCLEAR MILESTONE', 'WEAPONS OF MASS DESTRUCTION READY! Initial sovereign warhead stockpile unlocked in Inventory & Stockpile UI.', 'alert');
                    }
                }

                updateNuclearBannerUI();

                const ftaSummary = advanceFtaNegotiationsQuarter();
                const totalFtaCount = Object.keys(gameState.ftas).length;

                let unfundedAssociationPenalties = 0;
                for (const k in gameState.associations) {
                    if (!gameState.associations[k].funded) {
                        unfundedAssociationPenalties += (gameState.associations[k].bondRisk || 0.05);
                    }
                }

                if (gameState.debtToGdp > 80.0) {
                    const excess = Math.min(100.0, gameState.debtToGdp - 80.0);
                    gameState.bondRiskSpread = parseFloat((excess * 0.04 + unfundedAssociationPenalties).toFixed(2));
                } else if (gameState.debtToGdp < 35.0) {
                    gameState.bondRiskSpread = parseFloat((-0.20 + unfundedAssociationPenalties).toFixed(2)); 
                } else {
                    gameState.bondRiskSpread = parseFloat(unfundedAssociationPenalties.toFixed(2));
                }
                const effectiveBorrowingRate = Math.max(0.1, Math.min(25.0, gameState.bocRate + gameState.bondRiskSpread));

                const pitRev = (gameState.gdp * 0.38) * (gameState.pit / 100);
                const citRev = (gameState.gdp * 0.22) * (gameState.cit / 100);
                const gstRev = (gameState.gdp * 0.35) * (gameState.gst / 100);
                const carbonRev = (gameState.carbonPrice * 0.20); 
                const propTaxRev = (gameState.gdp * 0.15) * (gameState.propTaxRate / 100);
                const wealthTaxRev = (gameState.gdp * 0.05) * (gameState.wealthTaxRate / 100);
                const bankLevyRev = (gameState.gdp * 0.18) * (gameState.bankLevyRate / 100);
                const tariffRev = (gameState.gdp * 0.10) * (gameState.tariffBaseRate / 100);

                let industryTaxRev = 0;
                let totalSubsidyOutlays = 0;
                let totalIndustryOutput = 0;

                for (const key in gameState.industries) {
                    const ind = gameState.industries[key];
                    totalIndustryOutput += ind.output;
                    totalSubsidyOutlays += ind.subsidy;
                    if (!ind.exoneration) {
                        industryTaxRev += (ind.output * (ind.duty / 100)) + (ind.output * (ind.exportTax / 100));
                    }
                }

                const totalTaxRev = pitRev + citRev + gstRev + carbonRev + propTaxRev + wealthTaxRev + bankLevyRev + tariffRev + industryTaxRev;

                let totalSocialFunding = 0;
                for (const key in gameState.funding) {
                    totalSocialFunding += gameState.funding[key];
                }
                for (const key in gameState.associations) {
                    if (gameState.associations[key].funded) {
                        totalSocialFunding += gameState.associations[key].cost;
                    }
                }
                totalSocialFunding += getTotalDefenseCost();

                let debtServiceCost = Math.min(250.0, gameState.nationalDebt * (effectiveBorrowingRate / 100) * 0.05);
                const totalGovOutlays = totalSocialFunding + totalSubsidyOutlays + Math.max(0, debtServiceCost);
                
                gameState.budgetDeficit = totalGovOutlays - totalTaxRev;
                gameState.nationalDebt = Math.max(0, gameState.nationalDebt + (gameState.budgetDeficit / 8));
                gameState.debtToGdp = (gameState.nationalDebt / gameState.gdp) * 100;

                processFinancialSpreadsheetQuarter(totalTaxRev, totalGovOutlays, gameState.budgetDeficit);

                gameState.monetaryLagQueue.push(effectiveBorrowingRate);
                const laggedRate = gameState.monetaryLagQueue.shift(); 
                const monetaryDrag = (laggedRate - 2.5) * 0.25;

                const ftaTradeBonus = (ftaSummary.activeCount - 6) * 0.08 + (ftaSummary.negotiatingCount * 0.02);

                const infraBoost = (gameState.infraMultiplier - 1.0) * 0.18;
                const unionWagePush = (gameState.unionPowerIndex - 50) * 0.005;
                const surplusDrag = (gameState.budgetDeficit < 0) ? (Math.abs(gameState.budgetDeficit) * 0.003) : 0;

                let newGdpGrowth = 2.1 - monetaryDrag + infraBoost + ftaTradeBonus - surplusDrag + (totalIndustryOutput / 4300);
                newGdpGrowth = parseFloat((newGdpGrowth + (Math.random() - 0.5) * 0.2).toFixed(2));

                gameState.gdpGrowthRate = newGdpGrowth;
                gameState.gdp = gameState.gdp * (1 + (newGdpGrowth / 400));

                const demandPullInflation = (newGdpGrowth - 2.0) * 0.22 + unionWagePush;
                const rawInstantInflation = 2.0 + demandPullInflation;
                let newInflation = (0.7 * gameState.cpiInflation) + (0.3 * rawInstantInflation);
                gameState.cpiInflation = Math.max(0.1, parseFloat(newInflation.toFixed(2)));

                let newUnemployment = gameState.unemploymentRate + ((2.0 - newGdpGrowth) * 0.2);
                gameState.unemploymentRate = Math.min(15.0, Math.max(3.2, parseFloat(newUnemployment.toFixed(2))));

                gameState.history.labels.push(`Y${gameState.year} Q${gameState.quarter}`);
                gameState.history.gdpGrowth.push(gameState.gdpGrowthRate);
                gameState.history.inflation.push(gameState.cpiInflation);
                gameState.history.bocRate.push(effectiveBorrowingRate);
                gameState.history.debtGdp.push(parseFloat(gameState.debtToGdp.toFixed(1)));

                if (gameState.history.labels.length > 20) {
                    gameState.history.labels.shift();
                    gameState.history.gdpGrowth.shift();
                    gameState.history.inflation.shift();
                    gameState.history.bocRate.shift();
                    gameState.history.debtGdp.shift();
                }

                if (macroChartObj) macroChartObj.update();
                if (financeChartObj) financeChartObj.update();

                renderFtas();
                renderIndustries();
                renderKPIs();
                renderFinancialSpreadsheet();
                triggerRandomGlobalNews();

                if (checkGameOver()) return;

                saveGameToStorage();

                logNews('STATSCAN', `Quarterly report: GDP Growth ${gameState.gdpGrowthRate}%, CPI ${gameState.cpiInflation}%, Deficit $${gameState.budgetDeficit.toFixed(1)}B, Active FTAs: ${ftaSummary.activeCount}/${totalFtaCount} (${ftaSummary.negotiatingCount} in talks).`, 'info');
            } catch (err) {
                console.error("Error during advanceQuarter execution:", err);
            }
        }

        function triggerRandomGlobalNews() {
            const globalEvents = [
                { cat: 'GLOBAL MARKETS', text: 'Wall Street and European bourses hit record highs following upbeat semiconductor earnings and stabilized energy supplies.', type: 'success' },
                { cat: 'GEOPOLITICS', text: 'OPEC+ announces surprise crude output adjustments, causing volatility across international energy benchmarks.', type: 'alert' },
                { cat: 'ARCTIC SECURITY', text: 'Arctic Council Joint Patrols detect foreign surveillance submersibles near Canadian territorial waters; icebreaker response deployed.', type: 'alert' },
                { cat: 'TRADE LEDGER', text: 'Pacific Rim container shipping volume increases by 4.2% year-over-year, easing global supply chain bottlenecks.', type: 'success' },
                { cat: 'CYBER DEFENCE', text: 'Global AI Cyber Security Coalition neutralizes coordinated distributed attack against North American energy infrastructure.', type: 'success' }
            ];
            const ev = globalEvents[Math.floor(Math.random() * globalEvents.length)];
            logNews(ev.cat, ev.text, ev.type);
        }

        function logNews(category, text, type = 'info') {
            const container = document.getElementById('news-feed-container');
            if (!container) return;

            let badgeStyle = 'bg-sky-950 text-sky-400 border-sky-800';
            if (type === 'success') badgeStyle = 'bg-emerald-950 text-emerald-400 border-emerald-800';
            if (type === 'alert') badgeStyle = 'bg-rose-950 text-rose-400 border-rose-800';

            const timeStamp = `Y${gameState.year}-Q${gameState.quarter}`;
            const item = document.createElement('div');
            item.className = 'bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs space-y-1';
            item.innerHTML = `
                <div class="flex items-center justify-between">
                    <span class="font-bold text-[10px] uppercase px-1.5 py-0.5 rounded border ${badgeStyle}">${category}</span>
                    <span class="text-[10px] text-slate-500">${timeStamp}</span>
                </div>
                <p class="text-slate-300 leading-relaxed">${text}</p>
            `;
            container.prepend(item);
        }

        function clearNewsLog() {
            audioEngine.click();
            const container = document.getElementById('news-feed-container');
            if (container) container.innerHTML = '';
        }

        function renderKPIs() {
            try {
                document.getElementById('kpi-gdp').innerText = '$' + gameState.gdp.toFixed(3) + ' T';
                
                const growthEl = document.getElementById('kpi-gdp-growth');
                growthEl.innerText = (gameState.gdpGrowthRate >= 0 ? '+' : '') + gameState.gdpGrowthRate.toFixed(1) + '%';
                growthEl.className = `text-[11px] font-semibold ${gameState.gdpGrowthRate >= 0 ? 'text-emerald-400' : 'text-rose-400'}`;

                document.getElementById('kpi-inflation').innerText = gameState.cpiInflation.toFixed(1) + '%';
                document.getElementById('kpi-unemployment').innerText = gameState.unemploymentRate.toFixed(1) + '%';
                document.getElementById('kpi-rate').innerText = gameState.bocRate.toFixed(2) + '%';
                
                const spreadEl = document.getElementById('kpi-bond-spread');
                spreadEl.innerText = (gameState.bondRiskSpread >= 0 ? '+' : '') + Math.round(gameState.bondRiskSpread * 100) + ' bps';

                document.getElementById('kpi-debt').innerText = gameState.debtToGdp.toFixed(1) + '%';
                
                const balanceEl = document.getElementById('kpi-budget-balance');
                if (gameState.budgetDeficit > 0) {
                    balanceEl.innerText = '-$' + gameState.budgetDeficit.toFixed(1) + 'B';
                    balanceEl.className = 'text-[11px] font-semibold text-rose-400';
                } else {
                    balanceEl.innerText = '+$' + Math.abs(gameState.budgetDeficit).toFixed(1) + 'B';
                    balanceEl.className = 'text-[11px] font-semibold text-emerald-400';
                }

                document.getElementById('kpi-fx').innerText = '$' + gameState.cadToUsd.toFixed(3);
                
                const tradeEl = document.getElementById('kpi-trade');
                tradeEl.innerText = (gameState.tradeBalance >= 0 ? '+$' : '-$') + Math.abs(gameState.tradeBalance).toFixed(1) + 'B';
                tradeEl.className = `text-lg sm:text-2xl font-bold ${gameState.tradeBalance >= 0 ? 'text-slate-100' : 'text-rose-400'}`;

                document.getElementById('kpi-approval').innerText = Math.round(gameState.publicApproval) + '%';
            } catch (e) {
                console.error("KPI render error:", e);
            }
        }

        function renderFundingSliders() {
            const container = document.getElementById('funding-sliders-container');
            if (!container) return;
            container.innerHTML = '';

            const categories = [
                { id: 'health', name: 'Universal Healthcare & Hospitals', val: gameState.funding.health, min: 30, max: 180 },
                { id: 'education', name: 'Post-Secondary Education & Schools', val: gameState.funding.education, min: 20, max: 100 },
                { id: 'research', name: 'Scientific Research & AI Grants', val: gameState.funding.research, min: 5, max: 60 },
                { id: 'police', name: 'RCMP & Federal Law Enforcement', val: gameState.funding.police, min: 10, max: 70 },
                { id: 'transport', name: 'High-Speed Rail & Transport Hubs', val: gameState.funding.transport, min: 10, max: 90 },
                { id: 'environment', name: 'Clean Tech & Parks Protection', val: gameState.funding.environment, min: 2, max: 40 },
                { id: 'housing', name: 'Affordable Housing Construction', val: gameState.funding.housing, min: 5, max: 80 },
                { id: 'veterans', name: 'Veterans Affairs & Pensions', val: gameState.funding.veterans, min: 5, max: 40 },
                { id: 'childcare', name: 'Early Childhood Education & Care', val: gameState.funding.childcare, min: 5, max: 50 }
            ];

            categories.forEach(item => {
                const div = document.createElement('div');
                div.className = 'bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1.5 text-xs';
                div.innerHTML = `
                    <div class="flex justify-between font-semibold">
                        <span class="text-slate-200">${item.name}</span>
                        <span id="val-fund-${item.id}" class="text-purple-400 font-bold">$${item.val.toFixed(1)}B</span>
                    </div>
                    <input type="range" min="${item.min}" max="${item.max}" step="1" value="${item.val}" class="w-full h-1.5 bg-slate-800 rounded cursor-pointer" oninput="updateFunding('${item.id}', this.value)">
                `;
                container.appendChild(div);
            });
        }

        function renderIndustries() {
            const container = document.getElementById('industry-cards-container');
            if (!container) return;
            container.innerHTML = '';

            for (const key in gameState.industries) {
                const ind = gameState.industries[key];
                const card = document.createElement('div');
                card.className = 'bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2 text-xs';
                card.innerHTML = `
                    <div class="flex justify-between items-center border-b border-slate-800 pb-1.5">
                        <span class="font-bold text-slate-100">${ind.name}</span>
                        <span class="text-[10px] text-amber-400 font-mono font-bold">$${ind.output}B/yr</span>
                    </div>
                    <div class="grid grid-cols-2 gap-2 text-[11px]">
                        <div>
                            <label class="text-slate-400 block text-[10px]">Import Tariff (%)</label>
                            <input type="number" min="0" max="30" value="${ind.duty}" class="w-full bg-slate-900 border border-slate-700 rounded px-1.5 py-0.5 text-slate-200" onchange="updateIndustryParam('${key}', 'duty', this.value)">
                        </div>
                        <div>
                            <label class="text-slate-400 block text-[10px]">Subsidy ($B)</label>
                            <input type="number" min="0" max="50" value="${ind.subsidy}" class="w-full bg-slate-900 border border-slate-700 rounded px-1.5 py-0.5 text-slate-200" onchange="updateIndustryParam('${key}', 'subsidy', this.value)">
                        </div>
                        <div>
                            <label class="text-slate-400 block text-[10px]">Export Tax (%)</label>
                            <input type="number" min="0" max="20" value="${ind.exportTax}" class="w-full bg-slate-900 border border-slate-700 rounded px-1.5 py-0.5 text-slate-200" onchange="updateIndustryParam('${key}', 'exportTax', this.value)">
                        </div>
                        <div>
                            <label class="text-slate-400 block text-[10px]">Price Benchmark ($)</label>
                            <input type="number" min="100" max="10000" value="${ind.pricePerTon}" class="w-full bg-slate-900 border border-slate-700 rounded px-1.5 py-0.5 text-slate-200" onchange="updateIndustryParam('${key}', 'pricePerTon', this.value)">
                        </div>
                    </div>
                `;
                container.appendChild(card);
            }
        }

        function renderFtas() {
            const container = document.getElementById('fta-container');
            if (!container) return;
            container.innerHTML = '';

            const keys = Object.keys(gameState.ftas);
            const activeCount = keys.filter(k => gameState.ftas[k].active).length;
            const badge = document.getElementById('fta-count-badge');
            if (badge) {
                badge.innerText = `${activeCount}/${keys.length} Active (${keys.length} Global Possibilities)`;
            }

            for (const key of keys) {
                const fta = gameState.ftas[key];
                const progress = fta.active ? 100 : (fta.negotiationProgress || 0);
                const cutPct = fta.tariffCutPct || 85;
                const region = fta.region || 'Global';
                const roo = fta.rulesOfOrigin || 'Bilateral Origin Rules';

                const div = document.createElement('div');
                div.className = 'bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-2';
                div.innerHTML = `
                    <div class="flex justify-between items-start gap-2">
                        <div>
                            <span class="font-bold text-slate-200">${fta.name}</span>
                            <span class="ml-1.5 text-[9px] uppercase px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">${region}</span>
                        </div>
                        <div class="flex items-center gap-2 shrink-0">
                            <span class="text-[10px] text-slate-400">Ally Score: <strong class="text-sky-400">${fta.allyScore}%</strong></span>
                            <button id="fta-btn-${key}" onclick="toggleFta('${key}')" class="px-2.5 py-1 rounded text-[11px] font-bold transition cursor-pointer ${fta.active ? 'bg-emerald-950 text-emerald-400 border border-emerald-800 hover:bg-emerald-900' : 'bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700'}">
                                ${fta.active ? '<i class="fa-solid fa-check mr-1"></i> Active (Withdraw)' : (progress > 0 ? `<i class="fa-solid fa-handshake-angle mr-1"></i> Advance Round (${progress}%)` : '<i class="fa-solid fa-file-signature mr-1"></i> Request to Sign')}
                            </button>
                        </div>
                    </div>
                    <p class="text-[10px] text-slate-400 leading-normal">${fta.bonus} — Value: <strong class="text-amber-400">+$${fta.tradeValue}B</strong> • Tariff Cut: <strong class="text-emerald-400">${cutPct}%</strong> • RoO: <span class="text-slate-300">${roo}</span></p>
                    <div class="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800/80">
                        <div class="${fta.active ? 'bg-emerald-500' : 'bg-sky-500'} h-full transition-all duration-300" style="width: ${progress}%"></div>
                    </div>
                `;
                container.appendChild(div);
            }
        }

        function renderAssociations() {
            const container = document.getElementById('associations-container');
            if (!container) return;
            container.innerHTML = '';

            for (const key in gameState.associations) {
                const assoc = gameState.associations[key];
                const card = document.createElement('div');
                card.className = 'bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs space-y-2 flex flex-col justify-between';
                card.innerHTML = `
                    <div>
                        <div class="flex justify-between items-start">
                            <span class="font-bold text-slate-100">${assoc.name}</span>
                            <span class="text-teal-400 font-bold">$${assoc.cost}B / yr</span>
                        </div>
                        <p class="text-[11px] text-slate-400 mt-1 leading-relaxed">${assoc.desc}</p>
                    </div>
                    <div class="pt-2 border-t border-slate-800/80 flex justify-between items-center">
                        <span class="text-[10px] ${assoc.funded ? 'text-emerald-400' : 'text-rose-400'} font-semibold">
                            ${assoc.funded ? 'Status: Fully Funded & Aligned' : 'Status: Defunded / Opted Out'}
                        </span>
                        <button onclick="toggleAssociation('${key}')" class="px-3 py-1 rounded text-[11px] font-bold transition cursor-pointer ${assoc.funded ? 'bg-rose-950 text-rose-400 border border-rose-800 hover:bg-rose-900' : 'bg-emerald-950 text-emerald-400 border border-emerald-800 hover:bg-emerald-900'}">
                            ${assoc.funded ? 'Opt Out / Defund' : 'Fund & Join'}
                        </button>
                    </div>
                `;
                container.appendChild(card);
            }
        }

        // Window Initialization
        window.onload = function () {
            loadGameFromStorage();

            const loadingBar = document.getElementById('loading-bar');
            let progress = 0;
            const interval = setInterval(() => {
                progress += 25;
                if (loadingBar) loadingBar.style.width = progress + '%';
                if (progress >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        const loader = document.getElementById('loading-screen');
                        if (loader) {
                            loader.style.opacity = '0';
                            setTimeout(() => loader.style.display = 'none', 500);
                        }
                    }, 200);
                }
            }, 100);

            refreshAllUI();

            logNews('SYSTEM READY', 'EconoMaster Engine v5.5 initialized with 22 FTA trade corridors, multi-round & sectoral FTA logic, Web Audio synthesizer, DND missile production, graphic nuclear deployment canvas overlay, account balance spreadsheet & structural deficit engine.', 'success');
        };
