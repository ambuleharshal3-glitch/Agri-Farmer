// --- DATABASE (Simulated Backend) ---

const translations = {
    en: {
        title: "Agri-Sahayak",
        welcome_title: "Welcome, Farmer!",
        welcome_guest: "Welcome, Guest!",
        welcome_user: "Welcome,",
        guest: "Guest",
        welcome_subtitle: "Your one-stop solution for modern farming. Get started by selecting a service below.",
        nav_home: "Home",
        nav_detect: "Detect Disease",
        nav_market: "Market Prices",
        nav_weather: "Weather",
        nav_resources: "Resources",
        nav_fertilizer: "Fertilizer Guide",
        detect_title: "Crop Disease Detection",
        detect_instructions: "Upload a clear photo of the affected crop leaf. Our AI will analyze it for diseases.",
        upload_btn: "Upload Image",
        analyzing: "Analyzing...",
        analysis_result: "Analysis Result",
        symptoms: "Symptoms",
        organic_solution: "Organic Solution",
        chemical_solution: "Chemical Solution",
        fertilizer_rec: "Recommended Fertilizers",
        market_title: "Live Mandi Prices",
        weather_title: "Weather Forecast",
        resources_title: "Useful Resources",
        confidence: "Confidence",
        price_per_quintal: "Price per Quintal",
        fertilizer_title: "Fertilizer Guide",
        fertilizer_select_crop: "Select a Crop:",
        npk_ratio: "Ideal NPK Ratio",
        application_stages: "Application Stages",
        general_tips: "General Tips",
        login_title_placeholder: "Login or Sign Up",
        login_subtitle_placeholder: "Enter your details to continue.",
        login_btn_placeholder: "Login / Sign Up",
        guest_btn_placeholder: "Start as Guest",
        back_button_text: "Back"
    },
    hi: {
        title: "कृषि-सहायक",
        welcome_title: "किसान भाई, आपका स्वागत है!",
        welcome_guest: "अतिथि, आपका स्वागत है!",
        welcome_user: "आपका स्वागत है,",
        guest: "अतिथि",
        welcome_subtitle: "आधुनिक खेती के लिए आपका एकमात्र समाधान। नीचे दी गई सेवा का चयन करके आरंभ करें।",
        nav_home: "होम",
        nav_detect: "रोग पहचानें",
        nav_market: "बाजार मूल्य",
        nav_weather: "मौसम",
        nav_resources: "संसाधन",
        nav_fertilizer: "उर्वरक गाइड",
        detect_title: "फसल रोग का पता लगाना",
        detect_instructions: "प्रभावित फसल के पत्ते का एक स्पष्ट फोटो अपलोड करें। हमारा AI रोगों का विश्लेषण करेगा।",
        upload_btn: "फोटो अपलोड करें",
        analyzing: "विश्लेषण हो रहा है...",
        analysis_result: "विश्लेषण परिणाम",
        symptoms: "लक्षण",
        organic_solution: "जैविक समाधान",
        chemical_solution: "रासायनिक समाधान",
        fertilizer_rec: "अनुशंसित उर्वरक",
        market_title: "लाइव मंडी मूल्य",
        weather_title: "मौसम पूर्वानुमान",
        resources_title: "उपयोगी संसाधन",
        confidence: "आत्मविश्वास",
        price_per_quintal: "मूल्य प्रति क्विंटल",
        fertilizer_title: "उर्वरक गाइड",
        fertilizer_select_crop: "एक फसल चुनें:",
        npk_ratio: "आदर्श NPK अनुपात",
        application_stages: "आवेदन के चरण",
        general_tips: "सामान्य सुझाव",
        login_title_placeholder: "लॉगिन या साइन अप करें",
        login_subtitle_placeholder: "जारी रखने के लिए अपना विवरण दर्ज करें।",
        login_btn_placeholder: "लॉगिन / साइन अप करें",
        guest_btn_placeholder: "अतिथि के रूप में आरंभ करें",
        back_button_text: "वापस"
    }
};

const diseaseData = {
    en: [
        {
            name: "Tomato Late Blight",
            symptoms: "Large, dark brown blotches on leaves and stems, often with a white moldy growth on the underside. Fruits develop large, greasy, brown blotches.",
            organic_solution: "Spray with a copper-based fungicide. Ensure good air circulation by pruning and staking plants. Water at the base to avoid wet leaves.",
            chemical_solution: "Apply fungicides containing mancozeb or chlorothalonil as per product instructions, especially during wet weather.",
            fertilizer_rec: "Balanced NPK (e.g., 10-10-10) during growth. Increase Potassium (K) during fruiting to improve plant resistance."
        },
        {
            name: "Corn Common Rust",
            symptoms: "Small, cinnamon-brown, powdery pustules on both upper and lower leaf surfaces. Can also appear on stalks and husks.",
            organic_solution: "Plant resistant corn varieties. Remove and destroy infected plant debris after harvest. Ensure proper crop rotation.",
            chemical_solution: "Foliar fungicides like pyraclostrobin or azoxystrobin can be effective if applied early when rust is first detected.",
            fertilizer_rec: "Ensure adequate Nitrogen (N) for vigorous growth, but avoid excessive N which can make plants more susceptible. Potassium (K) helps with overall plant health."
        },
        {
            name: "Potato Early Blight",
            symptoms: "Dark, concentric rings ('target spots') on lower, older leaves. Lesions can enlarge and cause leaves to yellow and die.",
            organic_solution: "Practice crop rotation. Mulch around plants to reduce soil splash. Water consistently. Apply copper or sulfur sprays.",
            chemical_solution: "Preventative applications of fungicides with active ingredients like chlorothalonil or mancozeb are effective.",
            fertilizer_rec: "Maintain balanced soil fertility. Adequate levels of Phosphorus (P) and Potassium (K) are crucial for tuber development and plant strength."
        }
    ],
    hi: [
        {
            name: "टमाटर का पछेती झुलसा",
            symptoms: "पत्तियों और तनों पर बड़े, गहरे भूरे रंग के धब्बे, अक्सर नीचे की तरफ सफेद फफूंदी के साथ। फलों पर बड़े, चिकने, भूरे धब्बे विकसित होते हैं।",
            organic_solution: "कॉपर आधारित कवकनाशी का छिड़काव करें। पौधों की छंटाई और सहारा देकर अच्छा वायु संचार सुनिश्चित करें। गीली पत्तियों से बचने के लिए जड़ में पानी दें।",
            chemical_solution: "उत्पाद के निर्देशों के अनुसार मैनकोजेब या क्लोरोथालोनिल युक्त कवकनाशी का प्रयोग करें, खासकर गीले मौसम में।",
            fertilizer_rec: "विकास के दौरान संतुलित NPK (जैसे, 10-10-10)। पौधे के प्रतिरोध में सुधार के लिए फल लगने के दौरान पोटेशियम (K) बढ़ाएँ।"
        },
        {
            name: "मक्के का सामान्य रस्ट (गेरुआ)",
            symptoms: "पत्ती की ऊपरी और निचली दोनों सतहों पर छोटे, दालचीनी-भूरे, पाउडर जैसे दाने। डंठल और भूसी पर भी दिखाई दे सकते हैं।",
            organic_solution: "प्रतिरोधी मक्के की किस्में लगाएं। कटाई के बाद संक्रमित पौधों के मलबे को हटाकर नष्ट कर दें। उचित फसल चक्र सुनिश्चित करें।",
            chemical_solution: "पाइराक्लोस्ट्रोबिन या एज़ोक्सिस्ट्रोबिन जैसे पर्ण कवकनाशी प्रभावी हो सकते हैं यदि रस्ट का पता चलने पर जल्दी लगाया जाए।",
            fertilizer_rec: "जोरदार विकास के लिए पर्याप्त नाइट्रोजन (N) सुनिश्चित करें, लेकिन अत्यधिक N से बचें जो पौधों को अधिक संवेदनशील बना सकता है। पोटेशियम (K) समग्र पौधे के स्वास्थ्य में मदद करता है।"
        },
        {
            name: "आलू का अगेती झुलसा",
            symptoms: "निचली, पुरानी पत्तियों पर गहरे, संकेंद्रित छल्ले ('टारगेट स्पॉट')। घाव बड़े हो सकते हैं और पत्तियों के पीले होकर मरने का कारण बन सकते हैं।",
            organic_solution: "फसल चक्र का अभ्यास करें। मिट्टी के छींटे कम करने के लिए पौधों के चारों ओर गीली घास डालें। लगातार पानी दें। तांबा या सल्फर स्प्रे लागू करें।",
            chemical_solution: "क्लोरोथालोनिल या मैनकोजेब जैसे सक्रिय अवयवों वाले कवकनाशी का निवारक उपयोग प्रभावी है।",
            fertilizer_rec: "संतुलित मिट्टी की उर्वरता बनाए रखें। कंद के विकास और पौधे की मजबूती के लिए फास्फोरस (P) और पोटेशियम (K) का पर्याप्त स्तर महत्वपूर्ण है।"
        }
    ]
};

const fertilizerData = {
    en: [
        {
            name: "Wheat",
            logo: "https://cdn-icons-png.flaticon.com/512/8364/8364344.png",
            npk_ratio: "120:60:40 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose (at sowing)": "Half dose of Nitrogen (60 kg) + Full dose of Phosphorus (60 kg) and Potassium (40 kg).",
                "First Irrigation (20-25 days)": "One-fourth dose of Nitrogen (30 kg).",
                "Tillering Stage (40-45 days)": "Remaining one-fourth dose of Nitrogen (30 kg)."
            },
            tips: "Soil testing is highly recommended. Critical irrigation at Crown Root Initiation (CRI) stage is vital. Zinc deficiency can be corrected by applying Zinc Sulphate."
        },
        {
            name: "Rice (Paddy)",
            logo: "https://cdn-icons-png.flaticon.com/512/5791/5791880.png",
            npk_ratio: "100:50:50 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose (before transplanting)": "Half N (50 kg) + Full P (50 kg) and K (50 kg).",
                "Active Tillering (25-30 days after transplanting)": "One-fourth N (25 kg).",
                "Panicle Initiation (50-55 days after transplanting)": "Remaining one-fourth N (25 kg)."
            },
            tips: "Use Neem coated urea to increase nitrogen use efficiency. Prefers clayey loam soil with good water retention. Maintain 2-5 cm of standing water."
        },
        {
            name: "Tomato",
            logo: "https://cdn-icons-png.flaticon.com/512/3142/3142833.png",
            npk_ratio: "150:80:80 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose (during field preparation)": "One-third N (50 kg) + Full P (80 kg) and K (80 kg).",
                "30 Days after Transplanting": "One-third N (50 kg).",
                "50 Days after Transplanting": "Remaining one-third N (50 kg)."
            },
            tips: "Calcium is crucial for preventing Blossom End Rot. Staking is essential for better air circulation and fruit quality. Use of Boron can improve fruit set."
        },
        {
            name: "Cotton",
            logo: "https://cdn-icons-png.flaticon.com/512/1157/1157948.png",
            npk_ratio: "80:40:40 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "Full P (40kg) & K (40kg) and 1/3rd N (27kg).",
                "Squaring Stage": "1/3rd N (27kg).",
                "Flowering/Boll Development": "Remaining 1/3rd N (26kg)."
            },
            tips: "Cotton is sensitive to Boron deficiency. Avoid waterlogging, especially during boll development. Requires deep, well-drained soil."
        },
        {
            name: "Sugarcane",
            logo: "https://cdn-icons-png.flaticon.com/512/3015/3015359.png",
            npk_ratio: "250:80:120 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "1/3rd N (83kg), Full P (80kg) & K (120kg).",
                "Tillering (45-60 days)": "1/3rd N (83kg).",
                "Grand Growth (90-120 days)": "Remaining 1/3rd N (84kg)."
            },
            tips: "Heavy water requirement; drip irrigation is highly efficient. Iron is a key micronutrient. Earthing up is important for support and yield."
        },
        {
            name: "Soybean",
            logo: "https://cdn-icons-png.flaticon.com/512/4726/4726979.png",
            npk_ratio: "20:60:40 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose (at sowing)": "Full dose of NPK is applied at the time of sowing."
            },
            tips: "Being a legume, it fixes nitrogen. Use Rhizobium culture for better nodulation. Good drainage is critical to prevent root rot."
        },
        {
            name: "Mustard",
            logo: "https://cdn-icons-png.flaticon.com/512/4067/4067425.png",
            npk_ratio: "80:40:40 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "Half N (40kg), Full P (40kg) & K (40kg).",
                "30-35 Days after sowing": "Remaining half N (40kg)."
            },
            tips: "Sulphur is very important for oil content; apply 20-25 kg/ha. One irrigation at flowering stage can significantly boost yield."
        },
        {
            name: "Groundnut",
            logo: "https://cdn-icons-png.flaticon.com/512/2153/2153787.png",
            npk_ratio: "25:50:75 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose (at sowing)": "Full dose of NPK is applied at sowing."
            },
            tips: "Gypsum application (250 kg/ha) at the pegging stage is crucial for pod development. Prefers sandy loam soils."
        },
        {
            name: "Maize",
            logo: "https://cdn-icons-png.flaticon.com/512/3707/3707737.png",
            npk_ratio: "150:75:90 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "1/3rd N (50kg), Full P (75kg) & K (90kg).",
                "Knee-high stage (30-40 days)": "1/3rd N (50kg).",
                "Tasseling stage": "Remaining 1/3rd N (50kg)."
            },
            tips: "Zinc deficiency is common. Critical water stages are tasseling and silking. Apply Zinc Sulphate at 25 kg/ha as a basal dose."
        },
        {
            name: "Bajra (Pearl Millet)",
            logo: "https://cdn-icons-png.freepik.com/512/8821/8821427.png",
            npk_ratio: "80:40:40 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "Half N (40kg), Full P (40kg) & K (40kg).",
                "3-4 weeks after sowing": "Remaining half N (40kg)."
            },
            tips: "Highly drought tolerant. Responds well to organic manure. Prefers light, well-drained soils."
        },
        {
            name: "Jowar (Sorghum)",
            logo: "https://cdn-icons-png.freepik.com/512/8346/8346450.png",
            npk_ratio: "100:50:40 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "Half N (50kg), Full P (50kg) & K (40kg).",
                "30-35 days after sowing": "Remaining half N (50kg)."
            },
            tips: "Good for arid regions. Iron deficiency can occur in calcareous soils, correct with Ferrous Sulphate spray."
        },
        {
            name: "Gram (Chickpea)",
            logo: "https://cdn-icons-png.freepik.com/512/7161/7161173.png",
            npk_ratio: "20:60:20 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose (at sowing)": "Full dose of NPK applied at sowing."
            },
            tips: "Requires Rhizobium inoculation. Avoid excess nitrogen and irrigation as it causes excessive vegetative growth."
        },
        {
            name: "Tur (Pigeon Pea)",
            logo: "https://cdn-icons-png.flaticon.com/512/5987/5987455.png",
            npk_ratio: "20:40:20 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose (at sowing)": "Full dose of NPK applied at sowing."
            },
            tips: "Deep-rooted crop, performs well in dry conditions. Sulphur application (20 kg/ha) improves yield and protein content."
        },
        {
            name: "Moong (Green Gram)",
            logo: "https://cdn-icons-png.freepik.com/512/10398/10398327.png",
            npk_ratio: "20:40:20 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose (at sowing)": "Full dose applied at sowing."
            },
            tips: "Short duration crop. Use Rhizobium and Phosphorus Solubilizing Bacteria (PSB) for better nutrient availability."
        },
        {
            name: "Urad (Black Gram)",
            logo: "https://cdn-icons-png.flaticon.com/512/7313/7313813.png",
            npk_ratio: "20:40:20 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose (at sowing)": "Full dose applied at sowing."
            },
            tips: "Similar to Moong. Seed treatment with Rhizobium is beneficial. Requires one irrigation at pod filling stage if no rain."
        },
        {
            name: "Lentil (Masoor)",
            logo: "https://cdn-icons-png.flaticon.com/512/5987/5987449.png",
            npk_ratio: "20:60:20 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose (at sowing)": "Full dose applied at sowing."
            },
            tips: "Cool season crop. Boron application (1 kg/ha) can prevent flower drop and improve seed set."
        },
        {
            name: "Potato",
            logo: "https://cdn-icons-png.flaticon.com/512/1157/1157944.png",
            npk_ratio: "180:60:100 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose (Planting)": "Half N (90kg), Full P (60kg) & K (100kg).",
                "Earthing up (25-30 days)": "Remaining half N (90kg)."
            },
            tips: "Heavy feeder crop. Good amount of Farm Yard Manure (25 t/ha) is essential. Consistent moisture is key for tuber quality."
        },
        {
            name: "Onion",
            logo: "https://cdn-icons-png.flaticon.com/512/766/766026.png",
            npk_ratio: "100:50:50 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "Half N (50kg), Full P (50kg) & K (50kg).",
                "30 & 45 days after transplanting": "Remaining N in two splits (25kg each)."
            },
            tips: "Sulphur is vital for pungency and bulb development. Stop irrigation 15-20 days before harvesting for better shelf life."
        },
        {
            name: "Garlic",
            logo: "https://cdn-icons-png.flaticon.com/512/3103/3103765.png",
            npk_ratio: "100:50:50 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "Half N (50kg), Full P (50kg) & K (50kg).",
                "30-40 days after sowing": "Remaining half N (50kg)."
            },
            tips: "Requires well-drained loamy soil. Similar to onions, Sulphur is important. Avoid excessive water during bulb maturation."
        },
        {
            name: "Chilli",
            logo: "https://cdn-icons-png.flaticon.com/512/5029/5029133.png",
            npk_ratio: "120:60:80 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "1/3rd N (40kg), Full P (60kg) & K (80kg).",
                "30, 60, 90 days after transplanting": "Remaining N in three equal splits."
            },
            tips: "Micronutrients like Zinc and Boron are important for fruit quality. Use of stakes helps prevent lodging."
        },
        {
            name: "Turmeric",
            logo: "https://cdn-icons-png.freepik.com/512/2188/2188941.png",
            npk_ratio: "125:50:100 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "Full P (50kg) and Half K (50kg).",
                "45, 90, 120 days after planting": "Nitrogen in 3 equal splits. Remaining K at 90 days."
            },
            tips: "Heavy mulching with green leaves is essential to conserve moisture and add organic matter. Requires well-drained soil."
        },
        {
            name: "Ginger",
            logo: "https://cdn-icons-png.flaticon.com/512/2361/2361712.png",
            npk_ratio: "100:50:50 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "Full P (50kg) and Half K (25kg).",
                "45 & 90 days after planting": "N in two equal splits. Remaining K at 90 days."
            },
            tips: "Requires shade and high humidity. Application of neem cake helps in managing soil-borne diseases and nematodes."
        },
        {
            name: "Cumin",
            logo: "https://cdn-icons-png.freepik.com/512/8065/8065360.png",
            npk_ratio: "30:20:0 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "Full N & P dose at sowing."
            },
            tips: "Low nutrient requirement. Over-watering can lead to wilt and blight diseases. Prefers mild, dry climate."
        },
        {
            name: "Coriander",
            logo: "https://cdn-icons-png.freepik.com/512/4117/4117983.png",
            npk_ratio: "60:30:20 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "Half N (30kg), Full P & K.",
                "30 days after sowing": "Remaining half N (30kg)."
            },
            tips: "For leaf purpose, a higher dose of N (90kg) can be applied. For seeds, the recommended dose is sufficient."
        },
        {
            name: "Sunflower",
            logo: "https://cdn-icons-png.flaticon.com/512/2219/2219789.png",
            npk_ratio: "60:80:60 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "Half N (30kg), Full P & K.",
                "30-35 days after sowing": "Remaining half N (30kg)."
            },
            tips: "Boron is critical for seed setting. Foliar spray of Boron at flowering stage helps prevent hollow seeds."
        },
        {
            name: "Safflower",
            logo: "https://cdn-icons-png.freepik.com/512/5753/5753818.png",
            npk_ratio: "40:40:20 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "Full dose of NPK applied at sowing."
            },
            tips: "Drought tolerant crop, very deep-rooted. Suitable for dryland farming with minimal inputs."
        },
        {
            name: "Sesame (Til)",
            logo: "https://cdn-icons-png.freepik.com/512/4067/4067389.png",
            npk_ratio: "30:20:20 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "Full dose of NPK applied at sowing."
            },
            tips: "Light feeder, does well in light soils. Avoid water stagnation at all costs as it is very sensitive."
        },
        {
            name: "Ragi (Finger Millet)",
            logo: "https://cdn-icons-png.freepik.com/512/8821/8821427.png",
            npk_ratio: "40:20:20 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "Half N, Full P & K.",
                "25-30 days after transplanting": "Remaining half N."
            },
            tips: "Nutritious millet, hardy and drought resistant. Responds well to application of Azospirillum biofertilizer."
        },
        {
            name: "Castor",
            logo: "https://cdn-icons-png.flaticon.com/512/4738/4738128.png",
            npk_ratio: "60:40:20 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "Half N, Full P & K.",
                "35-40 days and 65-70 days after sowing": "Remaining N in two splits."
            },
            tips: "Industrial oilseed crop, well suited for rainfed conditions. Timely nipping of main shoot can encourage branching."
        },
        {
            name: "Brinjal (Eggplant)",
            logo: "https://cdn-icons-png.flaticon.com/512/1511/1511822.png",
            npk_ratio: "100:50:50 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "Half N, Full P & K.",
                "30, 60 days after transplanting": "Remaining N in two splits."
            },
            tips: "Long duration vegetable crop, requires consistent moisture and frequent picking for better yield."
        },
        {
            name: "Okra (Lady's Finger)",
            logo: "https://cdn-icons-png.flaticon.com/512/5790/5790412.png",
            npk_ratio: "80:40:40 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "Half N, Full P & K.",
                "30 days after sowing": "Remaining half N."
            },
            tips: "Fast-growing crop, requires warm weather. Timely control of Yellow Vein Mosaic virus is critical."
        },
        {
            name: "Cabbage",
            logo: "https://cdn-icons-png.flaticon.com/512/1368/1368482.png",
            npk_ratio: "150:80:120 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "Half N, Full P & K.",
                "30 & 45 days after transplanting": "Remaining N in two splits."
            },
            tips: "Heavy feeder. Boron and Molybdenum are important to prevent internal browning and whiptail respectively."
        },
        {
            name: "Cauliflower",
            logo: "https://cdn-icons-png.flaticon.com/512/1135/1135546.png",
            npk_ratio: "120:60:60 (N:P:K) kg/hectare",
            stages: {
                "Basal Dose": "Half N, Full P & K.",
                "30 & 45 days after transplanting": "Remaining N in two splits."
            },
            tips: "Sensitive to Boron ('browning') and Molybdenum ('whiptail') deficiency. Blanching (covering curd with leaves) is needed for white curd."
        }
    ],
    hi: [
        {
            name: "गेहूँ",
            logo: "https://cdn-icons-png.flaticon.com/512/8364/8364344.png",
            npk_ratio: "120:60:40 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक (बुवाई के समय)": "नाइट्रोजन की आधी खुराक (60 किग्रा) + फास्फोरस (60 किग्रा) और पोटेशियम (40 किग्रा) की पूरी खुराक।",
                "पहली सिंचाई (20-25 दिन)": "नाइट्रोजन की एक-चौथाई खुराक (30 किग्रा)।",
                "कल्ले फूटने की अवस्था (40-45 दिन)": "शेष एक-चौथाई नाइट्रोजन की खुराक (30 किग्रा)।"
            },
            tips: "मिट्टी परीक्षण की अत्यधिक अनुशंसा की जाती है। क्राउन रूट इनिशिएशन (CRI) अवस्था में महत्वपूर्ण सिंचाई बहुत जरूरी है। जिंक सल्फेट का प्रयोग कर जिंक की कमी को दूर किया जा सकता है।"
        },
        {
            name: "चावल (धान)",
            logo: "https://cdn-icons-png.flaticon.com/512/5791/5791880.png",
            npk_ratio: "100:50:50 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक (रोपाई से पहले)": "आधा N (50 किग्रा) + पूरा P (50 किग्रा) और K (50 किग्रा)।",
                "सक्रिय कल् peasantry (रोपाई के 25-30 दिन बाद)": "एक-चौथाई N (25 किग्रा)।",
                "बालियाँ निकलने की शुरुआत (रोपाई के 50-55 दिन बाद)": "शेष एक-चौथाई N (25 किग्रा)।"
            },
            tips: "नाइट्रोजन उपयोग दक्षता बढ़ाने के लिए नीम लेपित यूरिया का प्रयोग करें। अच्छी जल धारण क्षमता वाली चिकनी दोमट मिट्टी पसंद करता है। 2-5 सेमी खड़ा पानी बनाए रखें।"
        },
        {
            name: "टमाटर",
            logo: "https://cdn-icons-png.flaticon.com/512/3142/3142833.png",
            npk_ratio: "150:80:80 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक (खेत की तैयारी के दौरान)": "एक-तिहाई N (50 किग्रा) + पूरा P (80 किग्रा) और K (80 किग्रा)।",
                "रोपाई के 30 दिन बाद": "एक-तिहाई N (50 किग्रा)।",
                "रोपाई के 50 दिन बाद": "शेष एक-तिहाई N (50 किग्रा)।"
            },
            tips: "फलों को नीचे से सड़ने (ब्लॉसम एंड रोट) से रोकने के लिए कैल्शियम महत्वपूर्ण है। बेहतर वायु परिसंचरण और फलों की गुणवत्ता के लिए सहारा देना आवश्यक है। बोरॉन के उपयोग से फलों की सेटिंग में सुधार हो सकता है।"
        },
        {
            name: "कपास",
            logo: "https://cdn-icons-png.flaticon.com/512/1157/1157948.png",
            npk_ratio: "80:40:40 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "पूरा P (40 किग्रा) और K (40 किग्रा) और 1/3 N (27 किग्रा)।",
                "स्क्वेरिंग अवस्था": "1/3 N (27 किग्रा)।",
                "फूल/डिंडू विकास": "शेष 1/3 N (26 किग्रा)।"
            },
            tips: "कपास बोरॉन की कमी के प्रति संवेदनशील है। विशेषकर डिंडू विकास के दौरान जलभराव से बचें। गहरी, अच्छी जल निकासी वाली मिट्टी की आवश्यकता होती है।"
        },
        {
            name: "गन्ना",
            logo: "https://cdn-icons-png.flaticon.com/512/3015/3015359.png",
            npk_ratio: "250:80:120 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "1/3 N (83 किग्रा), पूरा P (80 किग्रा) और K (120 किग्रा)।",
                "कल्ले फूटना (45-60 दिन)": "1/3 N (83 किग्रा)।",
                "बढ़वार अवस्था (90-120 दिन)": "शेष 1/3 N (84 किग्रा)।"
            },
            tips: "पानी की भारी आवश्यकता; ड्रिप सिंचाई अत्यधिक कुशल है। लोहा एक प्रमुख सूक्ष्म पोषक तत्व है। सहारे और उपज के लिए मिट्टी चढ़ाना महत्वपूर्ण है।"
        },
        {
            name: "सोयाबीन",
            logo: "https://cdn-icons-png.flaticon.com/512/4726/4726979.png",
            npk_ratio: "20:60:40 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक (बुवाई के समय)": "NPK की पूरी खुराक बुवाई के समय दी जाती है।"
            },
            tips: "फलीदार होने के कारण यह नाइट्रोजन का स्थिरीकरण करती है। बेहतर गांठों के लिए राइजोबियम कल्चर का प्रयोग करें। जड़ सड़न को रोकने के लिए अच्छा जल निकास महत्वपूर्ण है।"
        },
        {
            name: "सरसों",
            logo: "https://cdn-icons-png.flaticon.com/512/4067/4067425.png",
            npk_ratio: "80:40:40 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "आधा N (40 किग्रा), पूरा P (40 किग्रा) और K (40 किग्रा)।",
                "बुवाई के 30-35 दिन बाद": "शेष आधा N (40 किग्रा)।"
            },
            tips: "तेल की मात्रा के लिए सल्फर बहुत महत्वपूर्ण है; 20-25 किग्रा/हेक्टेयर डालें। फूल आने की अवस्था में एक सिंचाई उपज को काफी बढ़ा सकती है।"
        },
        {
            name: "मूंगफली",
            logo: "https://cdn-icons-png.flaticon.com/512/2153/2153787.png",
            npk_ratio: "25:50:75 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक (बुवाई के समय)": "बुवाई के समय NPK की पूरी खुराक दी जाती है।"
            },
            tips: "फलियों के विकास के लिए पेगिंग अवस्था में जिप्सम का प्रयोग (250 किग्रा/हेक्टेयर) महत्वपूर्ण है। रेतीली दोमट मिट्टी पसंद करता है।"
        },
        {
            name: "मक्का",
            logo: "https://cdn-icons-png.flaticon.com/512/3707/3707737.png",
            npk_ratio: "150:75:90 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "1/3 N (50 किग्रा), पूरा P (75 किग्रा) और K (90 किग्रा)।",
                "घुटने तक की अवस्था (30-40 दिन)": "1/3 N (50 किग्रा)।",
                "नरमंजरी अवस्था": "शेष 1/3 N (50 किग्रा)।"
            },
            tips: "जिंक की कमी आम है। नरमंजरी और सिल्किंग महत्वपूर्ण जल अवस्थाएं हैं। जिंक सल्फेट 25 किग्रा/हेक्टेयर बुनियादी खुराक के रूप में डालें।"
        },
        {
            name: "बाजरा",
            logo: "https://cdn-icons-png.freepik.com/512/8821/8821427.png",
            npk_ratio: "80:40:40 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "आधा N (40 किग्रा), पूरा P (40 किग्रा) और K (40 किग्रा)।",
                "बुवाई के 3-4 सप्ताह बाद": "शेष आधा N (40 किग्रा)।"
            },
            tips: "अत्यधिक सूखा सहिष्णु। जैविक खाद के प्रति अच्छी प्रतिक्रिया देता है। हल्की, अच्छी जल निकासी वाली मिट्टी पसंद करता है।"
        },
        {
            name: "ज्वार",
            logo: "https://cdn-icons-png.freepik.com/512/8346/8346450.png",
            npk_ratio: "100:50:40 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "आधा N (50 किग्रा), पूरा P (50 किग्रा) और K (40 किग्रा)।",
                "बुवाई के 30-35 दिन बाद": "शेष आधा N (50 किग्रा)।"
            },
            tips: "शुष्क क्षेत्रों के लिए अच्छा है। चूने वाली मिट्टी में लोहे की कमी हो सकती है, फेरस सल्फेट स्प्रे से ठीक करें।"
        },
        {
            name: "चना",
            logo: "https://cdn-icons-png.freepik.com/512/7161/7161173.png",
            npk_ratio: "20:60:20 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक (बुवाई के समय)": "बुवाई के समय NPK की पूरी खुराक दी जाती है।"
            },
            tips: "राइजोबियम टीकाकरण की आवश्यकता है। अतिरिक्त नाइट्रोजन और सिंचाई से बचें क्योंकि इससे अत्यधिक वानस्पतिक वृद्धि होती है।"
        },
        {
            name: "अरहर (तूर)",
            logo: "https://cdn-icons-png.flaticon.com/512/5987/5987455.png",
            npk_ratio: "20:40:20 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक (बुवाई के समय)": "बुवाई के समय NPK की पूरी खुराक दी जाती है।"
            },
            tips: "गहरी जड़ वाली फसल, शुष्क परिस्थितियों में अच्छा प्रदर्शन करती है। सल्फर का प्रयोग (20 किग्रा/हेक्टेयर) उपज और प्रोटीन की मात्रा में सुधार करता है।"
        },
        {
            name: "मूंग",
            logo: "https://cdn-icons-png.freepik.com/512/10398/10398327.png",
            npk_ratio: "20:40:20 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक (बुवाई के समय)": "बुवाई के समय पूरी खुराक दी जाती है।"
            },
            tips: "कम अवधि की फसल। बेहतर पोषक तत्वों की उपलब्धता के लिए राइजोबियम और फास्फोरस सोलुबिलाइजिंग बैक्टीरिया (PSB) का प्रयोग करें।"
        },
        {
            name: "उड़द",
            logo: "https://cdn-icons-png.flaticon.com/512/7313/7313813.png",
            npk_ratio: "20:40:20 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक (बुवाई के समय)": "बुवाई के समय पूरी खुराक दी जाती है।"
            },
            tips: "मूंग के समान आवश्यकताएं। राइजोबियम से बीज उपचार फायदेमंद है। बारिश न होने पर फली भरने की अवस्था में एक सिंचाई की आवश्यकता होती है।"
        },
        {
            name: "मसूर",
            logo: "https://cdn-icons-png.flaticon.com/512/5987/5987449.png",
            npk_ratio: "20:60:20 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक (बुवाई के समय)": "बुवाई के समय पूरी खुराक दी जाती है।"
            },
            tips: "ठंडे मौसम की फसल। बोरॉन का प्रयोग (1 किग्रा/हेक्टेयर) फूलों को गिरने से रोक सकता है और बीज सेट में सुधार कर सकता है।"
        },
        {
            name: "आलू",
            logo: "https://cdn-icons-png.flaticon.com/512/1157/1157944.png",
            npk_ratio: "180:60:100 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक (रोपण)": "आधा N (90 किग्रा), पूरा P (60 किग्रा) और K (100 किग्रा)।",
                "मिट्टी चढ़ाना (25-30 दिन)": "शेष आधा N (90 किग्रा)।"
            },
            tips: "अधिक पोषक तत्व चाहने वाली फसल। अच्छी मात्रा में गोबर की खाद (25 टन/हेक्टेयर) आवश्यक है। कंद की गुणवत्ता के लिए लगातार नमी महत्वपूर्ण है।"
        },
        {
            name: "प्याज",
            logo: "https://cdn-icons-png.flaticon.com/512/766/766026.png",
            npk_ratio: "100:50:50 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "आधा N (50 किग्रा), पूरा P (50 किग्रा) और K (50 किग्रा)।",
                "रोपाई के 30 और 45 दिन बाद": "शेष N को दो विभाजनों में (प्रत्येक 25 किग्रा)।"
            },
            tips: "तीखेपन और कंद के विकास के लिए सल्फर महत्वपूर्ण है। बेहतर शेल्फ लाइफ के लिए कटाई से 15-20 दिन पहले सिंचाई बंद कर दें।"
        },
        {
            name: "लहसुन",
            logo: "https://cdn-icons-png.flaticon.com/512/3103/3103765.png",
            npk_ratio: "100:50:50 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "आधा N (50 किग्रा), पूरा P (50 किग्रा) और K (50 किग्रा)।",
                "बुवाई के 30-40 दिन बाद": "शेष आधा N (50 किग्रा)।"
            },
            tips: "अच्छी जल निकासी वाली दोमट मिट्टी की आवश्यकता होती है। प्याज के समान, सल्फर महत्वपूर्ण है। कंद की परिपक्वता के दौरान अत्यधिक पानी से बचें।"
        },
        {
            name: "मिर्च",
            logo: "https://cdn-icons-png.flaticon.com/512/5029/5029133.png",
            npk_ratio: "120:60:80 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "1/3 N (40 किग्रा), पूरा P (60 किग्रा) और K (80 किग्रा)।",
                "रोपाई के 30, 60, 90 दिन बाद": "शेष N को तीन बराबर विभाजनों में।"
            },
            tips: "जिंक और बोरॉन जैसे सूक्ष्म पोषक तत्व फलों की गुणवत्ता के लिए महत्वपूर्ण हैं। सहारे के लिए डंडों का उपयोग गिरने से रोकने में मदद करता है।"
        },
        {
            name: "हल्दी",
            logo: "https://cdn-icons-png.freepik.com/512/2188/2188941.png",
            npk_ratio: "125:50:100 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "पूरा P (50 किग्रा) और आधा K (50 किग्रा)।",
                "रोपण के 45, 90, 120 दिन बाद": "नाइट्रोजन 3 बराबर विभाजनों में। शेष K 90 दिनों में।"
            },
            tips: "नमी संरक्षण और जैविक पदार्थ जोड़ने के लिए हरी पत्तियों से भारी मल्चिंग आवश्यक है। अच्छी जल निकासी वाली मिट्टी की आवश्यकता होती है।"
        },
        {
            name: "अदरक",
            logo: "https://cdn-icons-png.flaticon.com/512/2361/2361712.png",
            npk_ratio: "100:50:50 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "पूरा P (50 किग्रा) और आधा K (25 किग्रा)।",
                "रोपण के 45 और 90 दिन बाद": "N दो बराबर विभाजनों में। शेष K 90 दिनों में।"
            },
            tips: "छाया और उच्च आर्द्रता की आवश्यकता होती है। नीम की खली का प्रयोग मिट्टी जनित रोगों और नेमाटोड के प्रबंधन में मदद करता है।"
        },
        {
            name: "जीरा",
            logo: "https://cdn-icons-png.freepik.com/512/8065/8065360.png",
            npk_ratio: "30:20:0 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "बुवाई के समय पूरी N और P की खुराक।"
            },
            tips: "कम पोषक तत्वों की आवश्यकता। अधिक पानी देने से उकठा और झुलसा रोग हो सकते हैं। हल्की, शुष्क जलवायु पसंद करता है।"
        },
        {
            name: "धनिया",
            logo: "https://cdn-icons-png.freepik.com/512/4117/4117983.png",
            npk_ratio: "60:30:20 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "आधा N (30 किग्रा), पूरा P और K।",
                "बुवाई के 30 दिन बाद": "शेष आधा N (30 किग्रा)।"
            },
            tips: "पत्तियों के उद्देश्य के लिए, N की उच्च खुराक (90 किग्रा) लागू की जा सकती है। बीजों के लिए, अनुशंसित खुराक पर्याप्त है।"
        },
        {
            name: "सूरजमुखी",
            logo: "https://cdn-icons-png.flaticon.com/512/2219/2219789.png",
            npk_ratio: "60:80:60 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "आधा N (30 किग्रा), पूरा P और K।",
                "बुवाई के 30-35 दिन बाद": "शेष आधा N (30 किग्रा)।"
            },
            tips: "बीज सेटिंग के लिए बोरॉन महत्वपूर्ण है। फूल आने की अवस्था में बोरॉन का पर्णीय छिड़काव खोखले बीजों को रोकने में मदद करता है।"
        },
        {
            name: "कुसुम",
            logo: "https://cdn-icons-png.freepik.com/512/5753/5753818.png",
            npk_ratio: "40:40:20 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "बुवाई के समय NPK की पूरी खुराक दी जाती है।"
            },
            tips: "सूखा सहिष्णु फसल, बहुत गहरी जड़ वाली। न्यूनतम लागत के साथ बारानी खेती के लिए उपयुक्त।"
        },
        {
            name: "तिल",
            logo: "https://cdn-icons-png.freepik.com/512/4067/4067389.png",
            npk_ratio: "30:20:20 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "बुवाई के समय NPK की पूरी खुराक दी जाती है।"
            },
            tips: "हल्के पोषक तत्व चाहने वाला, हल्की मिट्टी में अच्छा प्रदर्शन करता है। किसी भी कीमत पर पानी के ठहराव से बचें क्योंकि यह बहुत संवेदनशील है।"
        },
        {
            name: "रागी",
            logo: "https://cdn-icons-png.freepik.com/512/8821/8821427.png",
            npk_ratio: "40:20:20 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "आधा N, पूरा P और K।",
                "रोपाई के 25-30 दिन बाद": "शेष आधा N।"
            },
            tips: "पौष्टिक बाजरा, कठोर और सूखा प्रतिरोधी। एज़ोस्पिरिलम जैव उर्वरक के प्रयोग से अच्छी प्रतिक्रिया देता है।"
        },
        {
            name: "अरंडी",
            logo: "https://cdn-icons-png.flaticon.com/512/4738/4738128.png",
            npk_ratio: "60:40:20 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "आधा N, पूरा P और K।",
                "बुवाई के 35-40 दिन और 65-70 दिन बाद": "शेष N दो विभाजनों में।"
            },
            tips: "औद्योगिक तिलहन फसल, वर्षा आधारित परिस्थितियों के लिए उपयुक्त। मुख्य अंकुर की समय पर तुड़ाई शाखाओं को प्रोत्साहित कर सकती है।"
        },
        {
            name: "बैंगन",
            logo: "https://cdn-icons-png.flaticon.com/512/1511/1511822.png",
            npk_ratio: "100:50:50 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "आधा N, पूरा P और K।",
                "रोपाई के 30, 60 दिन बाद": "शेष N दो विभाजनों में।"
            },
            tips: "लंबी अवधि की सब्जी फसल, बेहतर उपज के लिए लगातार नमी और बार-बार तुड़ाई की आवश्यकता होती है।"
        },
        {
            name: "भिंडी",
            logo: "https://cdn-icons-png.flaticon.com/512/5790/5790412.png",
            npk_ratio: "80:40:40 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "आधा N, पूरा P और K।",
                "बुवाई के 30 दिन बाद": "शेष आधा N।"
            },
            tips: "तेजी से बढ़ने वाली फसल, गर्म मौसम की आवश्यकता होती है। येलो वेन मोजेक वायरस का समय पर नियंत्रण महत्वपूर्ण है।"
        },
        {
            name: "पत्ता गोभी",
            logo: "https://cdn-icons-png.flaticon.com/512/1368/1368482.png",
            npk_ratio: "150:80:120 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "आधा N, पूरा P और K।",
                "रोपाई के 30 और 45 दिन बाद": "शेष N दो विभाजनों में।"
            },
            tips: "अधिक पोषक तत्व चाहने वाला। क्रमशः आंतरिक भूरापन और व्हिपटेल को रोकने के लिए बोरॉन और मोलिब्डेनम महत्वपूर्ण हैं।"
        },
        {
            name: "फूलगोभी",
            logo: "https://cdn-icons-png.flaticon.com/512/1135/1135546.png",
            npk_ratio: "120:60:60 (N:P:K) किग्रा/हेक्टेयर",
            stages: {
                "बुनियादी खुराक": "आधा N, पूरा P और K।",
                "रोपाई के 30 और 45 दिन बाद": "शेष N दो विभाजनों में।"
            },
            tips: "बोरॉन ('ब्राउनिंग') और मोलिब्डेनम ('व्हिपटेल') की कमी के प्रति संवेदनशील। सफेद दही के लिए ब्लांचिंग (दही को पत्तियों से ढकना) की आवश्यकता होती है।"
        }
    ]
};

const resources = {
    en: [
        { name: "Kisan Suvidha", url: "https://kisansuvidha.gov.in/", desc: "Official app for farmers by the Indian government." },
        { name: "ICAR e-Prints", url: "http://eprints.icar.org.in/", desc: "Access to agricultural research and publications." },
        { name: "AgriMarket App", url: "https://play.google.com/store/apps/details?id=com.cgg.agmarknet.rknl", desc: "For checking market prices of crops." },
        { name: "IFFCO Kisan", url: "https://www.iffcokisan.com/", desc: "Portal by a leading fertilizer cooperative." },
        { name: "National Seeds Corporation", url: "https://www.indiaseeds.com/", desc: "Information on quality seeds." },
        { name: "India Meteorological Department (Agri)", url: "https://mausam.imd.gov.in/imd_latest/contents/agromet.php", desc: "Official weather and agromet advisories."},
        { name: "Ministry of Agriculture & Farmers Welfare", url: "https://agricoop.nic.in/", desc: "Main government ministry portal."},
        { name: "Kisan Call Centre", url: "#", desc: "Dial 1800-180-1551 for expert advice (Toll-Free)." },
        { name: "PM-KISAN Scheme", url: "https://pmkisan.gov.in/", desc: "Official portal for the PM-KISAN Samman Nidhi scheme." },
        { name: "e-NAM Portal", url: "https://www.enam.gov.in/web/", desc: "National Agriculture Market for online trading." },
        { name: "Bayer Crop Science", url: "https://www.bayer.com/en/agriculture", desc: "Global leader in seeds and crop protection." },
        { name: "Corteva Agriscience", url: "https://www.corteva.com/", desc: "Global pure-play agriculture company (seeds & protection)." },
        { name: "Syngenta Group", url: "https://www.syngenta.com/", desc: "Global provider of agricultural science and technology." },
        { name: "BASF Agricultural Solutions", url: "https://agriculture.basf.com/", desc: "Major provider of agricultural chemicals." },
        { name: "Nutrien", url: "https://www.nutrien.com/", desc: "World's largest fertilizer producer." },
        { name: "Yara International", url: "https://www.yara.com/", desc: "Leading global fertilizer company." },
        { name: "The Mosaic Company", url: "https://www.mosaicco.com/", desc: "Leading producer of phosphate and potash fertilizers." },
        { name: "John Deere", url: "https://www.deere.com/", desc: "Leading manufacturer of agricultural machinery." },
        { name: "CNH Industrial", url: "https://www.cnhindustrial.com/", desc: "Global leader in agricultural equipment (Case IH, New Holland)." },
        { name: "AGCO Corporation", url: "https://www.agcocorp.com/", desc: "Major manufacturer of agricultural equipment (Massey Ferguson)." },
        { name: "Kubota", url: "https://www.kubota.com/", desc: "Japanese multinational corporation for tractors and machinery." },
        { name: "Cargill", url: "https://www.cargill.com/", desc: "Global food, agriculture, and industrial products." },
        { name: "Archer Daniels Midland (ADM)", url: "https://www.adm.com/", desc: "Global leader in human and animal nutrition." },
        { name: "Bunge Limited", url: "https://www.bunge.com/", desc: "Global agribusiness and food company." },
        { name: "Louis Dreyfus Company", url: "https://www.ldc.com/", desc: "Global merchant and processor of agricultural goods." }
    ],
    hi: [
        { name: "किसान सुविधा", url: "https://kisansuvidha.gov.in/", desc: "भारत सरकार द्वारा किसानों के लिए आधिकारिक ऐप।" },
        { name: "ICAR ई-प्रिंट्स", url: "http://eprints.icar.org.in/", desc: "कृषि अनुसंधान और प्रकाशनों तक पहुंच।" },
        { name: "एग्रीमार्केट ऐप", url: "https://play.google.com/store/apps/details?id=com.cgg.agmarknet.rknl", desc: "फसलों के बाजार मूल्य की जाँच के लिए।" },
        { name: "इफको किसान", url: "https://www.iffcokisan.com/", desc: "एक प्रमुख उर्वरक सहकारी संस्था का पोर्टल।" },
        { name: "राष्ट्रीय बीज निगम", url: "https://www.indiaseeds.com/", desc: "गुणवत्ता वाले बीजों की जानकारी।" },
        { name: "भारत मौसम विज्ञान विभाग (कृषि)", url: "https://mausam.imd.gov.in/imd_latest/contents/agromet.php", desc: "आधिकारिक मौसम और कृषि-मौसम सलाह।"},
        { name: "कृषि एवं किसान कल्याण मंत्रालय", url: "https://agricoop.nic.in/", desc: "मुख्य सरकारी मंत्रालय पोर्टल।"},
        { name: "किसान कॉल सेंटर", url: "#", desc: "विशेषज्ञ सलाह के लिए 1800-180-1551 डायल करें (टोल-फ्री)।" },
        { name: "पीएम-किसान योजना", url: "https://pmkisan.gov.in/", desc: "पीएम-किसान सम्मान निधि योजना के लिए आधिकारिक पोर्टल।" },
        { name: "ई-नाम पोर्टल", url: "https://www.enam.gov.in/web/", desc: "ऑनलाइन ट्रेडिंग के लिए राष्ट्रीय कृषि बाजार।" },
        { name: "Bayer Crop Science", url: "https://www.bayer.com/en/agriculture", desc: "बीज और फसल सुरक्षा में वैश्विक नेता।" },
        { name: "Corteva Agriscience", url: "https://www.corteva.com/", desc: "वैश्विक कृषि कंपनी (बीज और संरक्षण)।" },
        { name: "Syngenta Group", url: "https://www.syngenta.com/", desc: "कृषि विज्ञान और प्रौद्योगिकी का वैश्विक प्रदाता।" },
        { name: "BASF Agricultural Solutions", url: "https://agriculture.basf.com/", desc: "कृषि रसायनों का प्रमुख प्रदाता।" },
        { name: "Nutrien", url: "https://www.nutrien.com/", desc: "दुनिया का सबसे बड़ा उर्वरक उत्पादक।" },
        { name: "Yara International", url: "https://www.yara.com/", desc: "अग्रणी वैश्विक उर्वरक कंपनी।" },
        { name: "The Mosaic Company", url: "https://www.mosaicco.com/", desc: "फॉस्फेट और पोटाश उर्वरकों का प्रमुख उत्पादक।" },
        { name: "John Deere", url: "https://www.deere.com/", desc: "कृषि मशीनरी का प्रमुख निर्माता।" },
        { name: "CNH Industrial", url: "https://www.cnhindustrial.com/", desc: "कृषि उपकरणों में वैश्विक नेता (Case IH, New Holland)।" },
        { name: "AGCO Corporation", url: "https://www.agcocorp.com/", desc: "कृषि उपकरणों का प्रमुख निर्माता (Massey Ferguson)।" },
        { name: "Kubota", url: "https://www.kubota.com/", desc: "ट्रैक्टर और मशीनरी के लिए जापानी बहुराष्ट्रीय निगम।" },
        { name: "Cargill", url: "https://www.cargill.com/", desc: "वैश्विक खाद्य, कृषि और औद्योगिक उत्पाद।" },
        { name: "Archer Daniels Midland (ADM)", url: "https://www.adm.com/", desc: "मानव और पशु पोषण में वैश्विक नेता।" },
        { name: "Bunge Limited", url: "https://www.bunge.com/", desc: "वैश्विक कृषि व्यवसाय और खाद्य कंपनी।" },
        { name: "Louis Dreyfus Company", url: "https://www.ldc.com/", desc: "कृषि वस्तुओं का वैश्विक व्यापारी और प्रोसेसर।" }
    ]
}

// --- GLOBAL STATE ---
let currentLanguage = 'en';
let activeSection = 'home-section';
let currentUser = null;

// --- CORE FUNCTIONS ---

// Function to update all text based on the selected language
function updateLanguage(lang) {
    currentLanguage = lang;
    document.querySelectorAll('[data-lang-key]').forEach(element => {
        const key = element.getAttribute('data-lang-key');
        if (translations[lang][key]) {
            element.innerText = translations[lang][key];
        }
    });
    // Update dynamic content
    generateMandiPrices();
    generateWeatherForecast();
    generateResourceLinks();
    generateFertilizerGuide();

    // Update user display on language change
    const userDisplay = document.getElementById('user-display');
    const welcomeTitle = document.querySelector('#home-section [data-lang-key="welcome_title"]');
    if (currentUser) {
        if (currentUser === 'Guest') {
            userDisplay.innerText = translations[currentLanguage].guest;
            welcomeTitle.innerText = translations[currentLanguage].welcome_guest;
        } else {
            userDisplay.innerText = currentUser; // email doesn't change
            welcomeTitle.innerText = `${translations[currentLanguage].welcome_user} ${currentUser}`;
        }
    }
}

// Function to show a specific section and hide others
function showSection(sectionId) {
    document.querySelectorAll('main > section').forEach(section => {
        section.classList.add('hidden');
    });
    document.getElementById(sectionId).classList.remove('hidden');

    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        item.classList.add('text-gray-600');
        if (item.getAttribute('onclick').includes(sectionId)) {
            item.classList.add('active');
            item.classList.remove('text-gray-600');
        }
    });

    activeSection = sectionId;
}

// --- DYNAMIC CONTENT GENERATORS (Simulated) ---

function generateMandiPrices() {
    const container = document.getElementById('mandi-prices');
    container.innerHTML = '';
    const crops = {
        en: ["Wheat", "Paddy", "Cotton", "Mustard", "Soybean", "Tomato"],
        hi: ["गेहूँ", "धान", "कपास", "सरसों", "सोयाबीन", "टमाटर"]
    };
    const locations = {
        en: ["Delhi", "Mumbai", "Kanpur", "Jaipur", "Indore", "Patna"],
        hi: ["दिल्ली", "मुंबई", "कानपुर", "जयपुर", "इंदौर", "पटना"]
    };

    for(let i = 0; i < 6; i++) {
        const crop = crops[currentLanguage][i];
        const location = locations[currentLanguage][i];
        const price = (Math.random() * (4500 - 2000) + 2000).toFixed(2);
        const priceKey = translations[currentLanguage].price_per_quintal || 'Price per Quintal';
        
        const card = `
            <div class="p-4 bg-white rounded-lg shadow-md">
                <h3 class="font-bold text-green-700">${crop}</h3>
                <p class="text-sm text-gray-500">${location}</p>
                <p class="mt-2 text-xl font-semibold">₹ ${price}</p>
                <p class="text-xs text-gray-500">${priceKey}</p>
            </div>`;
        container.innerHTML += card;
    }
}

function generateWeatherForecast() {
    const container = document.getElementById('weather-forecast');
    const conditions = {
        en: ["Sunny", "Partly Cloudy", "Light Rain", "Clear Skies", "Thunderstorm"],
        hi: ["धूप", "आंशिक रूप से बादल छाए रहेंगे", "हलकी बारिश", "साफ आसमान", "आंधी"]
    };
    const icons = ["sun", "cloud-sun", "cloud-drizzle", "wind", "cloud-lightning"];
    
    const temp = (Math.random() * (38 - 25) + 25).toFixed(1);
    const humidity = (Math.random() * (90 - 40) + 40).toFixed(0);
    const randomIndex = Math.floor(Math.random() * conditions.en.length);
    
    const weatherHTML = `
        <div class="flex items-center justify-between">
            <div>
                <p class="text-lg text-gray-600">${new Date().toLocaleDateString(currentLanguage === 'hi' ? 'hi-IN' : 'en-GB', { weekday: 'long' })}</p>
                <p class="text-4xl font-bold">${temp}°C</p>
                <p class="font-semibold text-green-700">${conditions[currentLanguage][randomIndex]}</p>
            </div>
            <div>
                <i data-lucide="${icons[randomIndex]}" class="w-24 h-24 text-yellow-500"></i>
            </div>
        </div>
        <div class="grid grid-cols-2 gap-4 pt-4 mt-4 border-t">
            <p><strong>Humidity:</strong> ${humidity}%</p>
            <p><strong>Wind:</strong> ${(Math.random() * 15).toFixed(1)} km/h</p>
        </div>`;
    container.innerHTML = weatherHTML;
    lucide.createIcons();
}

function generateResourceLinks() {
    const container = document.getElementById('resource-links');
    container.innerHTML = '';
    const links = resources[currentLanguage];
    links.forEach(link => {
        const linkHTML = `
            <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="block p-4 transition bg-white rounded-lg shadow-md hover:bg-green-50 hover:shadow-lg">
                <h3 class="font-semibold text-green-700">${link.name}</h3>
                <p class="text-sm text-gray-600">${link.desc}</p>
            </a>`;
        container.innerHTML += linkHTML;
    });
}

function generateFertilizerGuide() {
    const select = document.getElementById('crop-select');
    const detailsContainer = document.getElementById('fertilizer-details');
    const currentCropValue = select.value;
    
    select.innerHTML = `<option value="">-- ${translations[currentLanguage].fertilizer_select_crop} --</option>`;
    
    fertilizerData[currentLanguage].forEach(crop => {
        const option = document.createElement('option');
        option.value = crop.name;
        option.textContent = crop.name;
        select.appendChild(option);
    });
    
    select.value = currentCropValue; // Preserve selection on lang change

    if (select.value) {
        displayFertilizerDetails(select.value);
    } else {
         detailsContainer.classList.add('hidden');
    }
}

function displayFertilizerDetails(cropName) {
    const cropData = fertilizerData[currentLanguage].find(c => c.name === cropName);
    const detailsContainer = document.getElementById('fertilizer-details');

    if (!cropData) {
        detailsContainer.classList.add('hidden');
        return;
    }

    let stagesHTML = '';
    for (const stage in cropData.stages) {
        stagesHTML += `<div class="mb-2"><p class="font-semibold">${stage}</p><p class="text-gray-600">${cropData.stages[stage]}</p></div>`;
    }

    detailsContainer.innerHTML = `
        <div class="p-6 bg-white rounded-lg shadow-lg">
            <img src="${cropData.logo}" alt="${cropData.name}" class="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full p-2 object-contain shadow-inner">
            <h3 class="text-xl font-bold text-center text-green-700">${cropData.name}</h3>
            <div class="mt-4">
                <h4 class="font-bold text-green-800" data-lang-key="npk_ratio">${translations[currentLanguage].npk_ratio}:</h4>
                <p class="mt-1 text-gray-700">${cropData.npk_ratio}</p>
            </div>
            <div class="mt-4">
                <h4 class="font-bold text-green-800" data-lang-key="application_stages">${translations[currentLanguage].application_stages}:</h4>
                <div class="mt-2 space-y-2">${stagesHTML}</div>
            </div>
             <div class="mt-4">
                <h4 class="font-bold text-green-800" data-lang-key="general_tips">${translations[currentLanguage].general_tips}:</h4>
                <p class="mt-1 text-gray-700">${cropData.tips}</p>
            </div>
        </div>
    `;
    detailsContainer.classList.remove('hidden');
}

// --- DISEASE DETECTION LOGIC ---

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        document.getElementById('image-preview').src = e.target.result;
        document.getElementById('image-preview-container').classList.remove('hidden');
        
        // Show result container and loader
        document.getElementById('result-container').classList.remove('hidden');
        document.getElementById('result-content').classList.add('hidden');
        document.getElementById('loader').classList.remove('hidden');

        // Simulate AI processing
        setTimeout(() => {
            const allDiseases = diseaseData[currentLanguage];
            const randomDisease = allDiseases[Math.floor(Math.random() * allDiseases.length)];
            const confidence = (Math.random() * (98 - 85) + 85).toFixed(2);
            displayDiseaseResult(randomDisease, confidence);
        }, 2000); // 2-second delay
    };
    reader.readAsDataURL(file);
}

function displayDiseaseResult(disease, confidence) {
    document.getElementById('loader').classList.add('hidden');
    document.getElementById('result-content').classList.remove('hidden');

    document.getElementById('disease-name').innerText = disease.name;
    document.getElementById('confidence-score').innerText = `${translations[currentLanguage].confidence}: ${confidence}%`;
    document.getElementById('symptoms-text').innerText = disease.symptoms;
    document.getElementById('organic-solution-text').innerText = disease.organic_solution;
    document.getElementById('chemical-solution-text').innerText = disease.chemical_solution;
    document.getElementById('fertilizer-rec-text').innerText = disease.fertilizer_rec;
}


// --- AUTHENTICATION & APP INITIALIZATION ---

function proceedToApp(user) {
    currentUser = user; // Set the global user
    const loginOverlay = document.getElementById('login-overlay');
    const appContainer = document.getElementById('app');
    
    loginOverlay.classList.add('hidden');
    appContainer.classList.remove('hidden');

    const welcomeTitle = document.querySelector('#home-section [data-lang-key="welcome_title"]');
    const userDisplay = document.getElementById('user-display');
    
    if (user === 'Guest') {
         welcomeTitle.innerText = translations[currentLanguage].welcome_guest;
         userDisplay.innerText = translations[currentLanguage].guest;
    } else {
        welcomeTitle.innerText = `${translations[currentLanguage].welcome_user} ${user}`;
        userDisplay.innerText = user;
    }

    userDisplay.classList.remove('hidden');
    initializeApp();
}

function initializeApp() {
     // Initial setup
    updateLanguage(currentLanguage);
    showSection(activeSection);
    lucide.createIcons();
}


// --- EVENT LISTENERS & INITIALIZATION ---

document.addEventListener('DOMContentLoaded', () => {
    // Language buttons
    const langEnBtn = document.getElementById('lang-en');
    const langHiBtn = document.getElementById('lang-hi');

    langEnBtn.addEventListener('click', () => {
        updateLanguage('en');
        langEnBtn.classList.add('bg-green-700', 'text-white');
        langHiBtn.classList.remove('bg-green-700', 'text-white');
        langHiBtn.classList.add('text-gray-600');
    });

    langHiBtn.addEventListener('click', () => {
        updateLanguage('hi');
        langHiBtn.classList.add('bg-green-700', 'text-white');
        langEnBtn.classList.remove('bg-green-700', 'text-white');
        langEnBtn.classList.add('text-gray-600');
    });

    // Auth Form
    const authForm = document.getElementById('auth-form');
    const authError = document.getElementById('auth-error');
    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        
        if (password === '@nd123go' && email) {
            proceedToApp(email);
        } else {
            authError.textContent = "Password must be '@nd123go' and email cannot be empty.";
            authError.classList.remove('hidden');
        }
    });
    
    // Guest Button
    document.getElementById('guest-btn').addEventListener('click', () => {
        proceedToApp('Guest');
    });
    
    // Password visibility toggle
    const togglePasswordBtn = document.getElementById('toggle-password-btn');
    const passwordInput = document.getElementById('password');
    const passwordIcon = document.getElementById('toggle-password-icon');
    
    togglePasswordBtn.addEventListener('click', () => {
        const isPassword = passwordInput.type === 'password';
        passwordInput.type = isPassword ? 'text' : 'password';
        passwordIcon.setAttribute('data-lucide', isPassword ? 'eye-off' : 'eye');
        togglePasswordBtn.setAttribute('title', isPassword ? 'Hide password' : 'Show password');
        lucide.createIcons();
    });


    // Image upload
    document.getElementById('crop-image-input').addEventListener('change', handleImageUpload);
    
    // Fertilizer guide dropdown
    document.getElementById('crop-select').addEventListener('change', (e) => {
        displayFertilizerDetails(e.target.value);
    });
    
    // Initial language update for login screen
    updateLanguage(currentLanguage);
});