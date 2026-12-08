const THEMES = [
  { id: 'lime', label: 'ACID LIME', gradient: 'linear-gradient(135deg, #C8FF00 58%, #FFFFFF 58%)' },
  { id: 'teal', label: 'ELECTRIC TEAL', gradient: 'linear-gradient(135deg, #00E5FF 58%, #0077B6 58%)' }
];

const RETRO_LEGENDS = new Set([
  'R.D. Burman', 'Kishore Kumar', 'Lata Mangeshkar', 'Mohammed Rafi', 'S.D. Burman',
  'Asha Bhosle', 'Bappi Lahiri', 'Laxmikant-Pyarelal', 'Nadeem-Shravan', 'Jatin-Lalit',
  'Kumar Sanu', 'Udit Narayan', 'Alka Yagnik', 'Jagjit Singh',
  'Ilaiyaraaja', 'M.S. Viswanathan', 'S.P. Balasubrahmanyam', 'K.J. Yesudas', 'Deva',
  'K.S. Chithra', 'M.G. Sreekumar', 'Johnson Master', 'Raveendran', 'P. Jayachandran',
  'Ghantasala', 'M.M. Keeravani', 'Mani Sharma', 'Hemanta Mukherjee', 'Manna Dey',
  'Salil Chowdhury', 'Sudhir Phadke', 'Akshaya Mohanty', 'Prafulla Kar',
  'Nusrat Fateh Ali Khan', 'Gurdas Maan', 'Queen', 'Michael Jackson', 'ABBA',
  'Bee Gees', 'Boney M.', 'Modern Talking', 'George Michael', 'Prince', 'Madonna',
  'Whitney Houston', 'The Beatles', 'Tatsuro Yamashita', 'Mariya Takeuchi', 'Daft Punk'
]);

const LANGUAGES = [
  { id: 'Hindi', label: 'HINDI', country: 'IN', seedQueries: ['Bollywood dance hits', 'R.D. Burman retro hits', 'Kishore Kumar evergreen', '90s Bollywood superhits', 'Arijit Singh hits', 'Bollywood party songs'], artists: ['R.D. Burman', 'Kishore Kumar', 'Lata Mangeshkar', 'Mohammed Rafi', 'Asha Bhosle', 'Bappi Lahiri', 'Nadeem-Shravan', 'Kumar Sanu', 'Udit Narayan', 'Alka Yagnik', 'A.R. Rahman', 'Pritam', 'Arijit Singh', 'Badshah', 'Sunidhi Chauhan', 'Shreya Ghoshal', 'Vishal-Shekhar', 'DIVINE'] },
  { id: 'English', label: 'ENGLISH', country: 'US', seedQueries: ['Global top hits', '80s retro pop classics', '70s disco funk hits', 'Pop club anthems', 'EDM festival bangers', 'Hip hop hits'], artists: ['Michael Jackson', 'Queen', 'ABBA', 'Bee Gees', 'Boney M.', 'Modern Talking', 'George Michael', 'Prince', 'Madonna', 'Whitney Houston', 'The Weeknd', 'Drake', 'Dua Lipa', 'Calvin Harris', 'Fred again..', 'Daft Punk', 'Bruno Mars', 'Rihanna', 'Kendrick Lamar', 'David Guetta'] },
  { id: 'Punjabi', label: 'PUNJABI', country: 'IN', seedQueries: ['Punjabi party anthems', 'Gurdas Maan classic Punjabi', 'Punjabi bhangra hits', 'Nusrat Fateh Ali Khan', 'Diljit Dosanjh hits'], artists: ['Gurdas Maan', 'Nusrat Fateh Ali Khan', 'Diljit Dosanjh', 'Karan Aujla', 'Yo Yo Honey Singh', 'AP Dhillon', 'Sidhu Moose Wala', 'Shubh', 'Guru Randhawa', 'Abrar Ul Haq', 'Harrdy Sandhu', 'Imran Khan'] },
  { id: 'Malayalam', label: 'MALAYALAM', country: 'IN', seedQueries: ['Malayalam superhits', 'K.J. Yesudas Malayalam evergreen', 'Sushin Shyam Malayalam hits', 'Malayalam party dance songs', 'Johnson Master classics'], artists: ['K.J. Yesudas', 'K.S. Chithra', 'M.G. Sreekumar', 'Johnson Master', 'Raveendran', 'P. Jayachandran', 'Vineeth Sreenivasan', 'Sithara Krishnakumar', 'Vijay Yesudas', 'Sushin Shyam', 'Jakes Bejoy', 'Gopi Sundar', 'Hesham Abdul Wahab', 'Rex Vijayan', 'Job Kurian', 'Dabzee'] },
  { id: 'Tamil', label: 'TAMIL', country: 'IN', seedQueries: ['Ilaiyaraaja evergreen hits', 'Tamil kuthu songs', 'A.R. Rahman 90s Tamil', 'Anirudh Tamil hits'], artists: ['Ilaiyaraaja', 'S.P. Balasubrahmanyam', 'M.S. Viswanathan', 'K.J. Yesudas', 'A.R. Rahman', 'Anirudh Ravichander', 'Yuvan Shankar Raja', 'Harris Jayaraj', 'Santhosh Narayanan', 'Dhanush'] },
  { id: 'Telugu', label: 'TELUGU', country: 'IN', seedQueries: ['Ilaiyaraaja Telugu classics', 'S.P. Balasubrahmanyam Telugu', 'Telugu mass beats', 'Devi Sri Prasad Telugu'], artists: ['Ghantasala', 'S.P. Balasubrahmanyam', 'Ilaiyaraaja', 'M.M. Keeravani', 'Mani Sharma', 'Devi Sri Prasad', 'Thaman S', 'Anirudh Ravichander', 'Sid Sriram'] },
  { id: 'Bengali', label: 'BENGALI', country: 'IN', seedQueries: ['Kishore Kumar Bengali hits', 'Hemanta Mukherjee classics', 'Bengali modern songs'], artists: ['Hemanta Mukherjee', 'Manna Dey', 'Salil Chowdhury', 'R.D. Burman', 'Kishore Kumar', 'Anupam Roy', 'Fossils', 'Arijit Singh', 'Shreya Ghoshal'] },
  { id: 'Odia', label: 'ODIA', country: 'IN', seedQueries: ['Akshaya Mohanty Odia classics', 'Prafulla Kar Odia', 'Odia DJ songs', 'Sambalpuri DJ hits'], artists: ['Akshaya Mohanty', 'Prafulla Kar', 'Humane Sagar', 'Mantu Chhuria', 'Aseema Panda', 'Kuldeep Pattnaik', 'Ira Mohanty'] },
  { id: 'Marathi', label: 'MARATHI', country: 'IN', seedQueries: ['Sudhir Phadke Marathi classics', 'Marathi DJ songs', 'Ajay Atul Marathi'], artists: ['Sudhir Phadke', 'Lata Mangeshkar', 'Asha Bhosle', 'Ajay-Atul', 'Avadhoot Gupte', 'Adarsh Shinde'] },
  { id: 'Spanish', label: 'SPANISH / LATIN', country: 'ES', seedQueries: ['Reggaeton hits', 'Bad Bunny hits', 'Latin club anthems'], artists: ['Shakira', 'Daddy Yankee', 'Bad Bunny', 'Feid', 'Karol G', 'J Balvin', 'Rauw Alejandro', 'Maluma'] },
  { id: 'Korean', label: 'KOREAN (K-POP)', country: 'KR', seedQueries: ['K-pop hits', 'BTS hits', 'BLACKPINK songs', 'NewJeans songs'], artists: ['BTS', 'BLACKPINK', 'NewJeans', 'Stray Kids', 'aespa', 'Jung Kook', 'SEVENTEEN', 'TWICE'] },
  { id: 'Japanese', label: 'JAPANESE (J-POP)', country: 'JP', seedQueries: ['80s Japanese City Pop', 'Tatsuro Yamashita', 'J-pop hits'], artists: ['Tatsuro Yamashita', 'Mariya Takeuchi', 'YOASOBI', 'Kenshi Yonezu', 'Creepy Nuts', 'Fujii Kaze', 'LiSA', 'Ado'] },
  { id: 'Haryanvi', label: 'HARYANVI', country: 'IN', seedQueries: ['Haryanvi DJ songs', 'Haryanvi party hits'], artists: ['Sapna Choudhary', 'MC Square', 'Dhanda Nyoliwala', 'Masoom Sharma', 'Renuka Panwar'] },
  { id: 'Bhojpuri', label: 'BHOJPURI', country: 'IN', seedQueries: ['Bhojpuri DJ hits', 'Pawan Singh Bhojpuri'], artists: ['Pawan Singh', 'Khesari Lal Yadav', 'Ritesh Pandey', 'Shilpi Raj'] },
  { id: 'Arabic', label: 'ARABIC', country: 'AE', seedQueries: ['Arabic pop hits', 'Amr Diab hits', 'Arabic club dance'], artists: ['Amr Diab', 'Saad Lamjarred', 'Wegz', 'ElGrandeToto', 'Nancy Ajram'] },
  { id: 'French', label: 'FRENCH', country: 'FR', seedQueries: ['Daft Punk hits', 'French pop hits', 'Stromae hits'], artists: ['Daft Punk', 'Stromae', 'Aya Nakamura', 'DJ Snake', 'Gims'] },
  { id: 'Afrobeats', label: 'AFROBEATS', country: 'NG', seedQueries: ['Afrobeats hits', 'Amapiano club', 'Burna Boy hits'], artists: ['Rema', 'Burna Boy', 'Tyla', 'Wizkid', 'Asake', 'Davido'] }
];

const GENRES = [
  { id: '70s 80s Golden Retro', label: '70S & 80S GOLDEN RETRO', tag: 'R.D. Burman · Disco · Legends' },
  { id: '90s 2000s Retro', label: '90S & 2000S RETRO', tag: 'Nostalgic Evergreen Gold' },
  { id: 'Party Hits', label: 'PARTY & CLUB', tag: 'High Energy Club' },
  { id: 'Bollywood Dance', label: 'BOLLYWOOD DANCE', tag: 'Desi Floor Fillers' },
  { id: 'Bhangra Desi', label: 'BHANGRA / DHOL', tag: 'Wedding & Hostel Bangers' },
  { id: 'Hip-Hop Rap', label: 'HIP-HOP / RAP', tag: '808 Bass & Bars' },
  { id: 'Pop Anthems', label: 'POP ANTHEMS', tag: 'Global Singalongs' },
  { id: 'Dance EDM', label: 'DANCE / EDM', tag: 'Festival Drops' },
  { id: 'House Tech', label: 'HOUSE & TECHNO', tag: 'Underground 4/4' },
  { id: 'Romantic Love', label: 'ROMANTIC & GHAZAL', tag: 'Evergreen Melodies' },
  { id: 'Sufi Soul', label: 'SUFI & QAWAALI', tag: 'Acoustic & Soul' },
  { id: 'Afro Amapiano', label: 'AFRO / AMAPIANO', tag: 'Log Drum Bounce' },
  { id: 'Reggaeton Latin', label: 'REGGAETON', tag: 'Perreo & Latin Club' },
  { id: 'K-Pop City Pop', label: 'K-POP & CITY POP', tag: 'Seoul & Tokyo Grooves' },
  { id: 'Phonk Drift', label: 'PHONK / HARD BASS', tag: 'Gym & Night Drive' },
  { id: 'Rock Indie', label: 'ROCK & CLASSIC ROCK', tag: 'Stadium Anthems' },
  { id: 'Lo-Fi Chill', label: 'LO-FI & CHILL', tag: 'Afterparty Wind-Down' },
  { id: 'Mashup Remix', label: 'DJ REMIX & RETRO MIX', tag: 'Nonstop Club Edits' },
  { id: 'Workout Gym', label: 'GYM / BEAST MODE', tag: 'Adrenaline PR Tracks' },
  { id: 'Acoustic Unplugged', label: 'UNPLUGGED', tag: 'Raw Vocals & Guitars' }
];

// EXPANDED BUILT-IN FULL-LENGTH CATALOG (ZERO-DELAY INSTANT FULL SONGS ACROSS ALL LANGUAGES & ERAS)
const VERIFIED_FULL_CATALOG = [
  { id: 'yt_fJ9rUzIMcZQ', title: 'BOHEMIAN RHAPSODY', artist: 'Queen', lang: 'English', duration: 354, ytId: 'fJ9rUzIMcZQ', bpm: 144 },
  { id: 'yt_Zi_XLOBDo_Y', title: 'BILLIE JEAN', artist: 'Michael Jackson', lang: 'English', duration: 294, ytId: 'Zi_XLOBDo_Y', bpm: 117 },
  { id: 'yt_hTWKbfoikeg', title: 'SMELLS LIKE TEEN SPIRIT', artist: 'Nirvana', lang: 'English', duration: 278, ytId: 'hTWKbfoikeg', bpm: 117 },
  { id: 'yt_4NRXx6U8ABQ', title: 'BLINDING LIGHTS', artist: 'The Weeknd', lang: 'English', duration: 202, ytId: '4NRXx6U8ABQ', bpm: 171 },
  { id: 'yt_TUVcZfQe-Kw', title: 'LEVITATING', artist: 'Dua Lipa', lang: 'English', duration: 203, ytId: 'TUVcZfQe-Kw', bpm: 103 },
  { id: 'yt_FGBhQbmPwH8', title: 'ONE MORE TIME', artist: 'Daft Punk', lang: 'French', duration: 320, ytId: 'FGBhQbmPwH8', bpm: 123 },
  { id: 'yt_xFrGuyw1V8s', title: 'DANCING QUEEN', artist: 'ABBA', lang: 'English', duration: 232, ytId: 'xFrGuyw1V8s', bpm: 101 },
  { id: 'yt_JGwWNGJdvx8', title: 'SHAPE OF YOU', artist: 'Ed Sheeran', lang: 'English', duration: 263, ytId: 'JGwWNGJdvx8', bpm: 96 },
  { id: 'yt_Vgpv5PtWsn4', title: 'CHAIYYA CHAIYYA', artist: 'A.R. Rahman, Sukhwinder Singh', lang: 'Hindi', duration: 416, ytId: 'Vgpv5PtWsn4', bpm: 126 },
  { id: 'yt_YykjpeuMNEk', title: 'HYMN FOR THE WEEKEND', artist: 'Coldplay', lang: 'English', duration: 258, ytId: 'YykjpeuMNEk', bpm: 90 },
  { id: 'yt_pRpeEdMmmQ0', title: 'WAKA WAKA', artist: 'Shakira', lang: 'Spanish', duration: 211, ytId: 'pRpeEdMmmQ0', bpm: 127 },
  { id: 'yt_kJQP7kiw5Fk', title: 'DESPACITO', artist: 'Luis Fonsi, Daddy Yankee', lang: 'Spanish', duration: 281, ytId: 'kJQP7kiw5Fk', bpm: 89 },
  { id: 'yt_gdZLi9oWNZg', title: 'DYNAMITE', artist: 'BTS', lang: 'Korean', duration: 223, ytId: 'gdZLi9oWNZg', bpm: 114 },
  { id: 'yt_34Na4j8AVgA', title: 'STARBOY', artist: 'The Weeknd, Daft Punk', lang: 'English', duration: 230, ytId: '34Na4j8AVgA', bpm: 186 },
  { id: 'yt_OPf0YbXqDm0', title: 'UPTOWN FUNK', artist: 'Mark Ronson, Bruno Mars', lang: 'English', duration: 270, ytId: 'OPf0YbXqDm0', bpm: 115 },
  { id: 'yt_CevxZvSJLk8', title: 'ROAR', artist: 'Katy Perry', lang: 'English', duration: 269, ytId: 'CevxZvSJLk8', bpm: 90 },
  { id: 'yt_09R8_2nJtjg', title: 'SUGAR', artist: 'Maroon 5', lang: 'English', duration: 301, ytId: '09R8_2nJtjg', bpm: 120 },
  { id: 'yt_fRh_vgS2dFE', title: 'SORRY', artist: 'Justin Bieber', lang: 'English', duration: 205, ytId: 'fRh_vgS2dFE', bpm: 100 },
  { id: 'yt_ru0K8uYEZWw', title: 'CANT STOP THE FEELING', artist: 'Justin Timberlake', lang: 'English', duration: 285, ytId: 'ru0K8uYEZWw', bpm: 113 },
  { id: 'yt_IcrbM1l_BoI', title: 'WAKE ME UP', artist: 'Avicii', lang: 'English', duration: 272, ytId: 'IcrbM1l_BoI', bpm: 124 },
  { id: 'yt_60ItHLz5WEA', title: 'FADED', artist: 'Alan Walker', lang: 'English', duration: 212, ytId: '60ItHLz5WEA', bpm: 90 },
  { id: 'yt_2Vv-BfVoq4g', title: 'PERFECT', artist: 'Ed Sheeran', lang: 'English', duration: 279, ytId: '2Vv-BfVoq4g', bpm: 95 },
  { id: 'yt_RgKAFK5djSk', title: 'SEE YOU AGAIN', artist: 'Wiz Khalifa, Charlie Puth', lang: 'English', duration: 237, ytId: 'RgKAFK5djSk', bpm: 80 },
  { id: 'yt_lp-EO5I60KA', title: 'THINKING OUT LOUD', artist: 'Ed Sheeran', lang: 'English', duration: 296, ytId: 'lp-EO5I60KA', bpm: 79 },
  { id: 'yt_SlPhMPnQ58k', title: 'MEMORIES', artist: 'Maroon 5', lang: 'English', duration: 195, ytId: 'SlPhMPnQ58k', bpm: 91 },
  { id: 'yt_II2EO3Nw4m0', title: 'BADTAMEEZ DIL', artist: 'Pritam, Benny Dayal', lang: 'Hindi', duration: 252, ytId: 'II2EO3Nw4m0', bpm: 132 },
  { id: 'yt_NTHz9ckYOmU', title: 'KAR GAYI CHULL', artist: 'Badshah, Fazilpuria, Neha Kakkar', lang: 'Hindi', duration: 187, ytId: 'NTHz9ckYOmU', bpm: 122 },
  { id: 'yt_k4yXQkG2s1E', title: 'KALA CHASHMA', artist: 'Badshah, Amar Arshi, Neha Kakkar', lang: 'Hindi', duration: 185, ytId: 'k4yXQkG2s1E', bpm: 116 },
  { id: 'yt_VNs_cCtdbPc', title: 'BROWN MUNDE', artist: 'AP Dhillon, Gurinder Gill', lang: 'Punjabi', duration: 267, ytId: 'VNs_cCtdbPc', bpm: 96 },
  { id: 'yt_BddP6PYo2gs', title: 'KESARIYA', artist: 'Pritam, Arijit Singh', lang: 'Hindi', duration: 268, ytId: 'BddP6PYo2gs', bpm: 94 },
  { id: 'yt_tOM-nWPcR4U', title: 'ILLUMINATI', artist: 'Sushin Shyam, Dabzee', lang: 'Malayalam', duration: 215, ytId: 'tOM-nWPcR4U', bpm: 128 },
  { id: 'yt_FXiaIH49FWU', title: 'JIMIKKI KAMMAL', artist: 'Vineeth Sreenivasan, Shaan Rahman', lang: 'Malayalam', duration: 234, ytId: 'FXiaIH49FWU', bpm: 125 },
  { id: 'yt_0G2VxhV_gXM', title: 'MALARE', artist: 'Vijay Yesudas, Rajesh Murugesan', lang: 'Malayalam', duration: 314, ytId: '0G2VxhV_gXM', bpm: 88 },
  { id: 'yt_YR12Z8f1Dh8', title: 'WHY THIS KOLAVERI DI', artist: 'Anirudh Ravichander, Dhanush', lang: 'Tamil', duration: 248, ytId: 'YR12Z8f1Dh8', bpm: 104 },
  { id: 'yt_fRD_3vJagxk', title: 'VAATHI COMING', artist: 'Anirudh Ravichander', lang: 'Tamil', duration: 230, ytId: 'fRD_3vJagxk', bpm: 130 },
  { id: 'yt_2mDCVzruYzQ', title: 'BUTTA BOMMA', artist: 'Thaman S, Armaan Malik', lang: 'Telugu', duration: 214, ytId: '2mDCVzruYzQ', bpm: 112 },
  { id: 'yt_OsU0CGZoV8E', title: 'NAATU NAATU', artist: 'M.M. Keeravani, Rahul Sipligunj', lang: 'Telugu', duration: 274, ytId: 'OsU0CGZoV8E', bpm: 136 },
  { id: 'yt_69pPYkGiEAQ', title: 'MEHBOOBA MEHBOOBA', artist: 'R.D. Burman', lang: 'Hindi', duration: 236, ytId: '69pPYkGiEAQ', bpm: 120 },
  { id: 'yt_9PdSmDRGIuM', title: 'MERE SAPNON KI RANI', artist: 'Kishore Kumar, R.D. Burman', lang: 'Hindi', duration: 300, ytId: '9PdSmDRGIuM', bpm: 112 },
  { id: 'yt_Z-48u_uWMHY', title: 'JIMMY JIMMY AAJA', artist: 'Bappi Lahiri, Parvati Khan', lang: 'Hindi', duration: 185, ytId: 'Z-48u_uWMHY', bpm: 126 },
  { id: 'yt_vX2cDW8LUWk', title: 'EXCUSES', artist: 'AP Dhillon, Intense', lang: 'Punjabi', duration: 176, ytId: 'vX2cDW8LUWk', bpm: 95 },
  { id: 'yt_n_FCrCQ6-bA', title: '295', artist: 'Sidhu Moose Wala', lang: 'Punjabi', duration: 272, ytId: 'n_FCrCQ6-bA', bpm: 90 },
  { id: 'yt_mH_LFkWxpI0', title: 'LOVER', artist: 'Diljit Dosanjh', lang: 'Punjabi', duration: 190, ytId: 'mH_LFkWxpI0', bpm: 105 },
  { id: 'yt_sK7riqg2mr4', title: 'AGAR TUM SAATH HO', artist: 'A.R. Rahman, Alka Yagnik, Arijit Singh', lang: 'Hindi', duration: 341, ytId: 'sK7riqg2mr4', bpm: 84 },
  { id: 'yt_BBAyRBTfsOU', title: 'VAASTE', artist: 'Dhvani Bhanushali, Tanishk Bagchi', lang: 'Hindi', duration: 266, ytId: 'BBAyRBTfsOU', bpm: 95 },
  { id: 'yt_JFcgOboQZ08', title: 'DILBAR', artist: 'Neha Kakkar, Dhvani Bhanushali, Tanishk Bagchi', lang: 'Hindi', duration: 199, ytId: 'JFcgOboQZ08', bpm: 106 },
  { id: 'yt_yIIGQB6EMAM', title: 'BOM DIGGY DIGGY', artist: 'Zack Knight, Jasmin Walia', lang: 'Hindi', duration: 202, ytId: 'yIIGQB6EMAM', bpm: 105 },
  { id: 'yt_wF_B_aagLfI', title: 'TERI MITTI', artist: 'B Praak, Arko', lang: 'Hindi', duration: 287, ytId: 'wF_B_aagLfI', bpm: 82 },
  { id: 'yt_k3g_WjLCsXM', title: 'SAJNAVE', artist: 'Vishal Mishra', lang: 'Hindi', duration: 210, ytId: 'k3g_WjLCsXM', bpm: 92 },
  { id: 'yt_6FURuLYrR_Q', title: 'AE DIL HAI MUSHKIL', artist: 'Pritam, Arijit Singh', lang: 'Hindi', duration: 269, ytId: '6FURuLYrR_Q', bpm: 98 },
  { id: 'yt_09839DpTctU', title: 'HOTEL CALIFORNIA', artist: 'Eagles', lang: 'English', duration: 390, ytId: '09839DpTctU', bpm: 75 },
  { id: 'yt_btPJPFnesV4', title: 'EYE OF THE TIGER', artist: 'Survivor', lang: 'English', duration: 245, ytId: 'btPJPFnesV4', bpm: 109 },
  { id: 'yt_FTQbiNvZqaY', title: 'AFRICA', artist: 'Toto', lang: 'English', duration: 295, ytId: 'FTQbiNvZqaY', bpm: 93 },
  { id: 'yt_djV11Xbc914', title: 'TAKE ON ME', artist: 'a-ha', lang: 'English', duration: 226, ytId: 'djV11Xbc914', bpm: 169 },
  { id: 'yt_oRdxUFDoQe0', title: 'BEAT IT', artist: 'Michael Jackson', lang: 'English', duration: 258, ytId: 'oRdxUFDoQe0', bpm: 139 },
  { id: 'yt_sOnqjkJTMaA', title: 'THRILLER', artist: 'Michael Jackson', lang: 'English', duration: 357, ytId: 'sOnqjkJTMaA', bpm: 118 },
  { id: 'yt_dQw4w9WgXcQ', title: 'NEVER GONNA GIVE YOU UP', artist: 'Rick Astley', lang: 'English', duration: 213, ytId: 'dQw4w9WgXcQ', bpm: 113 },
  { id: 'yt_9bZkp7q19f0', title: 'GANGNAM STYLE', artist: 'PSY', lang: 'Korean', duration: 252, ytId: '9bZkp7q19f0', bpm: 132 },
  { id: 'yt_IHNzOHi8sJs', title: 'DDU-DU DDU-DU', artist: 'BLACKPINK', lang: 'Korean', duration: 215, ytId: 'IHNzOHi8sJs', bpm: 140 },
  { id: 'yt_ArmDp-zijuc', title: 'SUPER SHY', artist: 'NewJeans', lang: 'Korean', duration: 155, ytId: 'ArmDp-zijuc', bpm: 150 },
  { id: 'yt_zrFI2gJSuwA', title: 'IDOL', artist: 'YOASOBI', lang: 'Japanese', duration: 225, ytId: 'zrFI2gJSuwA', bpm: 166 },
  { id: 'yt_9Gj47G2e1Jc', title: 'PLASTIC LOVE', artist: 'Mariya Takeuchi', lang: 'Japanese', duration: 477, ytId: '9Gj47G2e1Jc', bpm: 102 },
  { id: 'yt_qU9mHegkTc4', title: '505', artist: 'Arctic Monkeys', lang: 'English', duration: 253, ytId: 'qU9mHegkTc4', bpm: 140 },
  { id: 'yt_gNi_6U5Pm_o', title: 'GOOD 4 U', artist: 'Olivia Rodrigo', lang: 'English', duration: 178, ytId: 'gNi_6U5Pm_o', bpm: 166 },
  { id: 'yt_aJOTlE1K90k', title: 'GIRLS LIKE YOU', artist: 'Maroon 5, Cardi B', lang: 'English', duration: 270, ytId: 'aJOTlE1K90k', bpm: 125 },
  { id: 'yt_7wtfhZwyrcc', title: 'BELIEVER', artist: 'Imagine Dragons', lang: 'English', duration: 216, ytId: '7wtfhZwyrcc', bpm: 125 },
  { id: 'yt_ktvTqknDobU', title: 'RADIOACTIVE', artist: 'Imagine Dragons', lang: 'English', duration: 261, ytId: 'ktvTqknDobU', bpm: 136 },
  { id: 'yt_uelHwf8o7_U', title: 'LOVE THE WAY YOU LIE', artist: 'Eminem, Rihanna', lang: 'English', duration: 266, ytId: 'uelHwf8o7_U', bpm: 87 },
  { id: 'yt__Yhyp-_hX2s', title: 'LOSE YOURSELF', artist: 'Eminem', lang: 'English', duration: 326, ytId: '_Yhyp-_hX2s', bpm: 171 },
  { id: 'yt_YqeW9_5kURI', title: 'LEAN ON', artist: 'Major Lazer, DJ Snake', lang: 'English', duration: 178, ytId: 'YqeW9_5kURI', bpm: 98 },
  { id: 'yt_pXRviuL6vMY', title: 'STRESSED OUT', artist: 'Twenty One Pilots', lang: 'English', duration: 225, ytId: 'pXRviuL6vMY', bpm: 85 },
  { id: 'yt_hLQl3WQQoQ0', title: 'SOMEONE LIKE YOU', artist: 'Adele', lang: 'English', duration: 285, ytId: 'hLQl3WQQoQ0', bpm: 68 },
  { id: 'yt_rYEDA3JcQqw', title: 'ROLLING IN THE DEEP', artist: 'Adele', lang: 'English', duration: 233, ytId: 'rYEDA3JcQqw', bpm: 105 },
  { id: 'yt_0KSOMA3QBU0', title: 'DARK HORSE', artist: 'Katy Perry', lang: 'English', duration: 225, ytId: '0KSOMA3QBU0', bpm: 132 },
  { id: 'yt_bo_efYhYU2A', title: 'SHALLOW', artist: 'Lady Gaga, Bradley Cooper', lang: 'English', duration: 217, ytId: 'bo_efYhYU2A', bpm: 96 },
  { id: 'yt_qrO4YZeyl0I', title: 'BAD ROMANCE', artist: 'Lady Gaga', lang: 'English', duration: 307, ytId: 'qrO4YZeyl0I', bpm: 119 },
  { id: 'yt_2zNSgSzhBfM', title: 'CANT HOLD US', artist: 'Macklemore & Ryan Lewis', lang: 'English', duration: 423, ytId: '2zNSgSzhBfM', bpm: 146 },
  { id: 'yt_SlPhMPnQ58k2', title: 'CALM DOWN', artist: 'Rema, Selena Gomez', lang: 'Afrobeats', duration: 239, ytId: 'WcIcVapfqXw', bpm: 107 },
  { id: 'yt_afr_02', title: 'LAST LAST', artist: 'Burna Boy', lang: 'Afrobeats', duration: 172, ytId: '421w1j87fEM', bpm: 108 },
  { id: 'yt_afr_03', title: 'WATER', artist: 'Tyla', lang: 'Afrobeats', duration: 200, ytId: 'XoiOOiuH8iI', bpm: 117 }
];

const MEMORY_KEY = 'apex_agent_hooks_v15';
const STEP_IDS = ['screen-welcome', 'screen-vibe', 'screen-artists', 'screen-setlist', 'screen-player'];
const TRANS_MODES = ['ZOOOP SWEEP', 'VINYL BRAKE', 'ECHO RISER', 'BASS DROP'];

const urlParams = new URLSearchParams(window.location.search);
const PARTY_ROOM = urlParams.get('party') || ('APEX-' + Math.random().toString(36).substring(2, 6).toUpperCase());
const IS_GUEST_REMOTE = urlParams.get('guest') === '1';

const state = {
  currentStep: 0,
  theme: 'lime',
  selectedLangs: new Set(['Hindi', 'English']),
  selectedGenres: new Set(['Party Hits', '70s 80s Golden Retro']),
  selectedArtists: new Set(),
  customArtists: [],
  tracks: [],
  seenKeys: new Set(),
  queryCursor: 0,
  isFetchingDb: false,
  autoStreamFeed: true,
  currentIdx: 0,
  isDeckB: true,
  isPlaying: false,
  playFull: false,
  autoDj: true,
  loopHook: false,
  bassBoost: true,
  vjOpen: false,
  vjStrobe: true,
  tempo: 1.0,
  transModeIdx: 0,
  currentTime: 20,
  waveHeights: [],
  draggingMarker: null,
  crowdRequests: [],
  savedHooks: JSON.parse(localStorage.getItem(MEMORY_KEY) || '{}')
};

// =========================================================================
// DUAL FULL-TRACK ENGINE: YOUTUBE FULL-LENGTH AUDIO + DIRECT HTML5 STREAM
// =========================================================================
const audioEl = document.getElementById('audio-deck-a');
let ytPlayer = null;
let ytReady = false;
let activeEngine = 'html5';

window.onYouTubeIframeAPIReady = function() {
  ytPlayer = new YT.Player('yt-player-frame', {
    height: '120',
    width: '120',
    videoId: 'fJ9rUzIMcZQ',
    playerVars: {
      autoplay: 0,
      controls: 0,
      disablekb: 1,
      fs: 0,
      modestbranding: 1,
      rel: 0,
      origin: window.location.origin
    },
    events: {
      onReady: () => {
        ytReady = true;
        ytPlayer.setVolume(100);
      },
      onStateChange: (event) => {
        if (activeEngine !== 'yt') return;
        const t = state.tracks[state.currentIdx];
        if (!t) return;
        if (event.data === YT.PlayerState.PLAYING) {
          state.isPlaying = true;
          const dur = ytPlayer.getDuration();
          if (dur && dur > 30) {
            t.duration = Math.round(dur);
            if (!state.playFull && t.outSec >= t.duration) {
              t.inSec = Math.min(22, Math.floor(t.duration * 0.14));
              t.outSec = Math.min(t.duration - 5, t.inSec + 65);
            }
          }
          renderPlayer();
        } else if (event.data === YT.PlayerState.ENDED) {
          if (state.loopHook && !state.playFull) {
            ytPlayer.seekTo(t.inSec, true);
            ytPlayer.playVideo();
          } else if (state.loopHook && state.playFull) {
            ytPlayer.seekTo(0, true);
            ytPlayer.playVideo();
          } else if (state.autoDj || state.playFull) {
            performCleanTransition(state.currentIdx + 1);
          }
        }
      },
      onError: () => {
        if (activeEngine === 'yt' && state.isPlaying) {
          skipTrack();
        }
      }
    }
  });
};

setInterval(() => {
  if (activeEngine !== 'yt' || !ytReady || !state.isPlaying) return;
  try {
    const cur = ytPlayer.getCurrentTime() || 0;
    const dur = ytPlayer.getDuration() || 0;
    state.currentTime = cur;
    const t = state.tracks[state.currentIdx];
    if (t && dur > 30) t.duration = Math.round(dur);

    if (t && !state.playFull) {
      if (state.loopHook && cur >= t.outSec) {
        ytPlayer.seekTo(t.inSec, true);
        state.currentTime = t.inSec;
        return;
      }
      if (state.autoDj && cur >= t.outSec) {
        performCleanTransition(state.currentIdx + 1);
        return;
      }
    }
    renderPlayer();
  } catch (e) {}
}, 250);

// =========================================================================
// WEB AUDIO SYNTH FX (ZOOOP, AIRHORN, DROP, DHOL, LASER)
// =========================================================================
let audioCtx = null, analyser = null, freqData = null, bassFilter = null;

function setupWebAudio() {
  if (audioCtx) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
    const src = audioCtx.createMediaElementSource(audioEl);
    bassFilter = audioCtx.createBiquadFilter();
    bassFilter.type = 'lowshelf';
    bassFilter.frequency.value = 110;
    bassFilter.gain.value = state.bassBoost ? 8.0 : 0;

    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.6;
    freqData = new Uint8Array(analyser.frequencyBinCount);

    src.connect(bassFilter);
    bassFilter.connect(analyser);
    analyser.connect(audioCtx.destination);
  } catch (e) {}
}

function triggerDjFx(type) {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    const ctx = audioCtx || new AudioContextClass();
    if (ctx.state === 'suspended') ctx.resume();
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.value = 0.32;
    master.connect(ctx.destination);

    if (type === 'zooop') {
      const osc = ctx.createOscillator(), sub = ctx.createOscillator(), g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(1420, now + 0.14);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.34);

      sub.type = 'triangle';
      sub.frequency.setValueAtTime(280, now);
      sub.frequency.exponentialRampToValueAtTime(2100, now + 0.15);
      sub.frequency.exponentialRampToValueAtTime(420, now + 0.34);

      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.65, now + 0.05);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(g); sub.connect(g); g.connect(master);
      osc.start(now); sub.start(now);
      osc.stop(now + 0.36); sub.stop(now + 0.36);
    } else if (type === 'horn') {
      [440, 554.37, 659.25].forEach(freq => {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq * 0.94, now);
        osc.frequency.exponentialRampToValueAtTime(freq, now + 0.06);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.88, now + 0.52);
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.35, now + 0.03);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
        osc.connect(g); g.connect(master);
        osc.start(now); osc.stop(now + 0.56);
      });
    } else if (type === 'drop') {
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(34, now + 0.85);
      g.gain.setValueAtTime(0.9, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
      osc.connect(g); g.connect(master);
      osc.start(now); osc.stop(now + 0.92);
    } else if (type === 'snare') {
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(210, now);
      osc.frequency.exponentialRampToValueAtTime(68, now + 0.22);
      g.gain.setValueAtTime(0.85, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.connect(g); g.connect(master);
      osc.start(now); osc.stop(now + 0.26);
    } else if (type === 'riser') {
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(2400, now + 0.42);
      g.gain.setValueAtTime(0.4, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.connect(g); g.connect(master);
      osc.start(now); osc.stop(now + 0.46);
    }
  } catch (e) {}
}

function estimateBpm(title, idStr) {
  let hash = 0;
  const s = `${title}_${idStr}`;
  for (let i = 0; i < s.length; i++) hash = (hash * 31 + s.charCodeAt(i)) & 0xffff;
  return 96 + (hash % 38);
}

function fmtTime(sec) {
  sec = Math.max(0, Math.floor(sec));
  return `${Math.floor(sec / 60)}:${sec % 60 < 10 ? '0' : ''}${sec % 60}`;
}

function renderThemePalettes() {
  ['nav-theme-palette', 'welcome-theme-palette', 'player-theme-palette'].forEach(containerId => {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = '';
    THEMES.forEach(t => {
      const sw = document.createElement('button');
      sw.type = 'button';
      sw.className = 'theme-swatch' + (state.theme === t.id ? ' active' : '');
      sw.style.background = t.gradient;
      sw.textContent = t.label;
      sw.onclick = () => {
        state.theme = t.id;
        document.body.setAttribute('data-theme', t.id);
        renderThemePalettes();
      };
      el.appendChild(sw);
    });
  });
}

// =========================================================================
// KEYLESS BUILT-IN FULL-SONG DATABASES (AUDIUS V1 + SAAVN MIRRORS + CATALOG)
// =========================================================================
const SAAVN_MIRRORS = [
  'https://saavn.sumit.co/api/search/songs',
  'https://jiosaavn-api-privatecvc2.vercel.app/search/songs',
  'https://saavn.dev/api/search/songs'
];

function decodeHtml(str) {
  if (!str) return '';
  return String(str).replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&amp;/g, '&');
}

async function fetchAudiusFullTracks(term, limit = 25, offset = 0) {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    const url = `https://api.audius.co/v1/tracks/search?query=${encodeURIComponent(term)}&limit=${limit}&offset=${offset}&app_name=APEX_DJ`;
    const res = await fetch(url, { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) return [];
    const json = await res.json();
    return (json?.data || []).filter(item => item.id && item.is_streamable !== false && (item.duration || 0) >= 60).map(item => {
      const dur = Math.round(item.duration);
      const title = (item.title || 'Track').toUpperCase();
      const artist = item.user?.name || 'Artist';
      const hookIn = Math.min(24, Math.floor(dur * 0.15));
      const hookOut = Math.min(dur - 5, hookIn + 65);
      return {
        id: `audius_${item.id}`,
        title,
        artist,
        artwork: item.artwork?.['480x480'] || item.artwork?.['150x150'] || '',
        duration: dur,
        inSec: hookIn,
        outSec: hookOut,
        bpm: item.bpm || estimateBpm(title, item.id),
        energy: 8 + (title.length % 2),
        audioUrl: `https://api.audius.co/v1/tracks/${item.id}/stream?app_name=APEX_DJ`,
        isFullStream: true,
        source: 'FULL STREAM'
      };
    });
  } catch (e) {
    return [];
  }
}

async function fetchAudiusTrendingTracks(genre = '', limit = 30, offset = 0) {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    const gParam = genre ? `&genre=${encodeURIComponent(genre)}` : '';
    const url = `https://api.audius.co/v1/tracks/trending?limit=${limit}&offset=${offset}${gParam}&app_name=APEX_DJ`;
    const res = await fetch(url, { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) return [];
    const json = await res.json();
    return (json?.data || []).filter(item => item.id && item.is_streamable !== false && (item.duration || 0) >= 60).map(item => {
      const dur = Math.round(item.duration);
      const title = (item.title || 'Track').toUpperCase();
      const artist = item.user?.name || 'Artist';
      const hookIn = Math.min(24, Math.floor(dur * 0.15));
      const hookOut = Math.min(dur - 5, hookIn + 65);
      return {
        id: `audius_${item.id}`,
        title,
        artist,
        artwork: item.artwork?.['480x480'] || item.artwork?.['150x150'] || '',
        duration: dur,
        inSec: hookIn,
        outSec: hookOut,
        bpm: item.bpm || estimateBpm(title, item.id),
        energy: 8 + (title.length % 2),
        audioUrl: `https://api.audius.co/v1/tracks/${item.id}/stream?app_name=APEX_DJ`,
        isFullStream: true,
        source: 'FULL STREAM'
      };
    });
  } catch (e) {
    return [];
  }
}

async function fetchSaavnFullTracks(term, limit = 20, page = 0) {
  for (const base of SAAVN_MIRRORS) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 4500);
      const res = await fetch(`${base}?query=${encodeURIComponent(term)}&page=${page}&limit=${limit}`, { signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) continue;
      const json = await res.json();
      const results = json?.data?.results || json?.results || [];
      const out = [];
      for (const item of results) {
        const dl = item.downloadUrl || [];
        if (!Array.isArray(dl) || !dl.length) continue;
        const best = dl[dl.length - 1];
        const streamUrl = best?.url || best?.link;
        if (!streamUrl) continue;
        const imgs = item.image || [];
        const art = Array.isArray(imgs) && imgs.length
          ? (imgs[imgs.length - 1]?.url || imgs[imgs.length - 1]?.link || '')
          : '';
        const title = decodeHtml(item.name || item.title || 'Unknown').toUpperCase();
        const artistRaw = item.artists?.primary?.map(a => a.name).join(', ') || item.primaryArtists || 'Artist';
        const artist = decodeHtml(artistRaw);
        const dur = Math.max(45, Number(item.duration) || 210);
        const hookIn = Math.min(28, Math.floor(dur * 0.16));
        const hookOut = Math.min(dur - 5, hookIn + 65);
        out.push({
          id: `saavn_${item.id}`,
          title,
          artist,
          artwork: art,
          duration: dur,
          inSec: hookIn,
          outSec: hookOut,
          bpm: estimateBpm(title, item.id),
          energy: 8 + (title.length % 2),
          audioUrl: streamUrl,
          isFullStream: true,
          source: 'FULL 320K'
        });
      }
      if (out.length > 0) return out;
    } catch (e) {}
  }
  return [];
}

function getMatchingVerifiedTracks(includeAllFallback = false) {
  const langs = state.selectedLangs;
  const artists = Array.from(state.selectedArtists).map(a => a.toLowerCase());
  const filtered = VERIFIED_FULL_CATALOG.filter(item => {
    if (artists.length > 0) return artists.some(a => item.artist.toLowerCase().includes(a));
    if (langs.size > 0) return langs.has(item.lang);
    return true;
  });
  const list = (filtered.length > 0 || !includeAllFallback) ? filtered : VERIFIED_FULL_CATALOG;
  return list.map(item => {
    const hookIn = Math.min(24, Math.floor(item.duration * 0.15));
    const hookOut = Math.min(item.duration - 5, hookIn + 65);
    return {
      ...item,
      artwork: `https://i.ytimg.com/vi/${item.ytId}/hqdefault.jpg`,
      inSec: hookIn,
      outSec: hookOut,
      energy: 9,
      isFullStream: true,
      source: 'FULL TRACK'
    };
  });
}

async function queryMusicDatabases(term, limit = 25, pageOffset = 0) {
  const settled = await Promise.allSettled([
    fetchSaavnFullTracks(term, limit, pageOffset),
    fetchAudiusFullTracks(term, limit, pageOffset * limit)
  ]);
  const combined = [];
  settled.forEach(r => { if (r.status === 'fulfilled' && Array.isArray(r.value)) combined.push(...r.value); });
  const deduped = [];
  const seen = new Set();
  for (const t of combined) {
    const key = `${t.title.slice(0, 22)}_${t.artist.slice(0, 14)}`.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    deduped.push(t);
    if (deduped.length >= limit) break;
  }
  return deduped;
}

async function fetchMoreTracksFromDatabase(reset = false, batchLimit = 40, silentBackground = false) {
  if (state.isFetchingDb) return;
  state.isFetchingDb = true;

  const loadMoreBtn = document.getElementById('btn-load-more-db');
  const feedPill = document.getElementById('live-feed-status');
  if (loadMoreBtn && !silentBackground) {
    loadMoreBtn.disabled = true;
    loadMoreBtn.textContent = 'LOADING 40 MORE FULL SONGS...';
  }
  if (feedPill) feedPill.textContent = '● FETCHING FULL-LENGTH TRACKS FROM OPEN CATALOGS...';

  if (reset) {
    state.tracks = [];
    state.seenKeys.clear();
    state.queryCursor = 0;
    state.currentIdx = 0;

    const instantVerified = getMatchingVerifiedTracks(false);
    instantVerified.forEach(t => {
      const key = `${t.title.slice(0, 22)}_${t.artist.slice(0, 14)}`.toLowerCase();
      if (!state.seenKeys.has(key)) {
        state.seenKeys.add(key);
        const saved = state.savedHooks[t.id];
        if (saved) { t.inSec = saved.inSec; t.outSec = saved.outSec; }
        state.tracks.push(t);
      }
    });
    if (state.currentStep === 3) renderSetlist();
  }

  const cursor = state.queryCursor++;
  const queries = [];
  const artists = [...Array.from(state.selectedArtists), ...state.customArtists];
  const langs = Array.from(state.selectedLangs);
  const genres = Array.from(state.selectedGenres);

  // Rotate through artists, languages, and genres on every click so each click fetches fresh songs
  if (artists.length > 0) {
    for (let i = 0; i < Math.min(4, artists.length); i++) {
      const a = artists[(cursor + i) % artists.length];
      queries.push(`${a} hits`);
    }
  }
  const activeLangs = langs.length ? langs : ['Hindi', 'English', 'Punjabi'];
  activeLangs.forEach((l, idx) => {
    const langObj = LANGUAGES.find(x => x.id === l);
    const seedList = langObj?.seedQueries || [`${l} top hits`];
    const seed = seedList[(cursor + idx) % seedList.length];
    const g = genres.length ? genres[(cursor + idx) % genres.length] : '';
    queries.push(g ? `${l} ${g}` : seed);
    queries.push(seed);
  });

  const uniqueQueries = Array.from(new Set(queries)).slice(0, 5);
  const pageNum = Math.floor(cursor / 2);
  const audiusOffset = cursor * 25;

  const settled = await Promise.allSettled([
    ...uniqueQueries.map(q => queryMusicDatabases(q, 20, pageNum)),
    fetchAudiusTrendingTracks('', 35, audiusOffset)
  ]);

  let newlyAdded = 0;
  for (const res of settled) {
    if (res.status !== 'fulfilled' || !Array.isArray(res.value)) continue;
    for (const track of res.value) {
      const key = `${track.title.slice(0, 22)}_${track.artist.slice(0, 14)}`.toLowerCase();
      if (state.seenKeys.has(key)) continue;
      state.seenKeys.add(key);
      const saved = state.savedHooks[track.id];
      if (saved) { track.inSec = saved.inSec; track.outSec = saved.outSec; }
      state.tracks.push(track);
      newlyAdded++;
      if (newlyAdded >= batchLimit) break;
    }
    if (newlyAdded >= batchLimit) break;
  }

  // If external network queries yielded fewer than 15 new items, backfill from full verified catalog
  if (newlyAdded < 15) {
    for (const track of getMatchingVerifiedTracks(true)) {
      const key = `${track.title.slice(0, 22)}_${track.artist.slice(0, 14)}`.toLowerCase();
      if (state.seenKeys.has(key)) continue;
      state.seenKeys.add(key);
      state.tracks.push(track);
      newlyAdded++;
      if (newlyAdded >= batchLimit) break;
    }
  }

  state.isFetchingDb = false;
  if (loadMoreBtn) {
    loadMoreBtn.disabled = false;
    loadMoreBtn.textContent = '+ LOAD 40 MORE FULL SONGS';
  }
  if (feedPill) {
    feedPill.textContent = `● ${state.tracks.length} FULL-LENGTH TRACKS LOADED (+${newlyAdded} NEW)`;
  }

  if (state.currentStep === 3) renderSetlist();
  if (state.currentStep === 4) renderPlayer();
}

async function addCustomSongByQuery(rawQuery) {
  const q = rawQuery.trim();
  if (!q) return;
  const found = await queryMusicDatabases(q, 15, 0);
  if (found.length > 0) {
    found.reverse().forEach(t => {
      const key = `${t.title.slice(0, 22)}_${t.artist.slice(0, 14)}`.toLowerCase();
      if (!state.seenKeys.has(key)) {
        state.seenKeys.add(key);
        state.tracks.unshift(t);
      }
    });
    state.currentIdx = 0;
    renderSetlist();
  }
}

// =========================================================================
// CLEAN ZOOOP TRANSITION + TRUE FULL-SONG PLAYBACK
// =========================================================================
function performCleanTransition(nextIdx) {
  const mode = TRANS_MODES[state.transModeIdx];
  const slash = document.getElementById('skip-slash');
  slash.classList.remove('sweep'); void slash.offsetWidth; slash.classList.add('sweep');

  if (mode === 'ZOOOP SWEEP') triggerDjFx('zooop');
  else if (mode === 'ECHO RISER') triggerDjFx('riser');
  else if (mode === 'BASS DROP') triggerDjFx('drop');

  setTimeout(() => {
    state.isDeckB = !state.isDeckB;
    loadTrack(nextIdx, true);
  }, 90);
}

function skipTrack() {
  performCleanTransition(state.currentIdx + 1);
}

function stopBothEngines() {
  try { audioEl.pause(); } catch (e) {}
  try { if (ytReady && ytPlayer) ytPlayer.pauseVideo(); } catch (e) {}
}

function loadTrack(idx, autoPlay = false, startFromZero = false) {
  if (!state.tracks.length) return;
  state.currentIdx = (idx + state.tracks.length) % state.tracks.length;
  if (!startFromZero) state.playFull = false;

  if (state.tracks.length - state.currentIdx <= 5) {
    fetchMoreTracksFromDatabase(false, 35, true);
  }

  const t = state.tracks[state.currentIdx];
  const infoEl = document.getElementById('deck-main-info');
  infoEl.classList.add('switching');
  setTimeout(() => infoEl.classList.remove('switching'), 220);

  generateWaveform(t.id);
  stopBothEngines();

  const startPos = (state.playFull || startFromZero) ? 0 : t.inSec;
  state.currentTime = startPos;

  if (t.ytId) {
    activeEngine = 'yt';
    document.getElementById('stream-status-tag').textContent = 'FULL TRACK';
    if (ytReady && ytPlayer) {
      ytPlayer.setPlaybackRate(state.tempo);
      if (autoPlay) {
        ytPlayer.loadVideoById({ videoId: t.ytId, startSeconds: startPos });
        state.isPlaying = true;
      } else {
        ytPlayer.cueVideoById({ videoId: t.ytId, startSeconds: startPos });
      }
    }
  } else if (t.audioUrl) {
    activeEngine = 'html5';
    document.getElementById('stream-status-tag').textContent = t.source || 'FULL STREAM';
    audioEl.playbackRate = state.tempo;
    audioEl.src = t.audioUrl;
    audioEl.onloadedmetadata = () => {
      if (audioEl.duration && isFinite(audioEl.duration)) {
        t.duration = Math.round(audioEl.duration);
        if (!state.playFull && t.outSec >= t.duration) {
          t.inSec = Math.min(22, Math.floor(t.duration * 0.14));
          t.outSec = Math.min(t.duration - 5, t.inSec + 65);
        }
      }
      audioEl.currentTime = (state.playFull || startFromZero) ? 0 : t.inSec;
      state.currentTime = audioEl.currentTime;
      renderPlayer();
      if (autoPlay) startPlayback();
    };
  }
  renderPlayer();
}

function togglePlayFullTrack() {
  const t = state.tracks[state.currentIdx];
  if (!t) return;
  state.playFull = !state.playFull;

  if (state.playFull) {
    t.inSec = 0;
    t.outSec = t.duration;
    if (state.currentTime > 3) {
      state.currentTime = 0;
      if (activeEngine === 'yt' && ytReady) ytPlayer.seekTo(0, true);
      else if (audioEl.src) audioEl.currentTime = 0;
    }
    if (!state.isPlaying) startPlayback();
    document.getElementById('agent-text').textContent =
      `PLAY FULL ON (${fmtTime(t.duration)}) — PLAYING ENTIRE SONG FROM 0:00 TO ${fmtTime(t.duration)}`;
  } else {
    t.inSec = Math.min(22, Math.floor(t.duration * 0.14));
    t.outSec = Math.min(t.duration - 5, t.inSec + 65);
    document.getElementById('agent-text').textContent = `HOOK MODE RESTORED — CUTS AT OUT ${fmtTime(t.outSec)}`;
  }
  renderPlayer();
}

audioEl.addEventListener('timeupdate', () => {
  if (activeEngine !== 'html5' || !state.isPlaying) return;
  state.currentTime = audioEl.currentTime;
  const t = state.tracks[state.currentIdx];
  if (!t) return;
  if (!state.playFull) {
    if (state.loopHook && state.currentTime >= t.outSec) {
      audioEl.currentTime = t.inSec;
      state.currentTime = t.inSec;
      return;
    }
    if (state.autoDj && state.currentTime >= t.outSec) {
      performCleanTransition(state.currentIdx + 1);
      return;
    }
  }
  renderPlayer();
});

audioEl.addEventListener('ended', () => {
  if (activeEngine !== 'html5' || !state.isPlaying) return;
  if (state.loopHook) {
    audioEl.currentTime = 0;
    audioEl.play().catch(() => {});
  } else if (state.autoDj || state.playFull) {
    performCleanTransition(state.currentIdx + 1);
  }
});

function startPlayback() {
  state.isPlaying = true;
  if (activeEngine === 'yt' && ytReady && ytPlayer) {
    ytPlayer.setPlaybackRate(state.tempo);
    ytPlayer.playVideo();
  } else {
    setupWebAudio();
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    audioEl.playbackRate = state.tempo;
    if (audioEl.src) audioEl.play().catch(() => {});
  }
  renderPlayer();
}

function pausePlayback() {
  state.isPlaying = false;
  stopBothEngines();
  document.getElementById('agent-text').textContent = `PAUSED AT ${fmtTime(state.currentTime)}. RESUME PICKS UP EXACTLY HERE`;
  renderPlayer();
}

function togglePlayPause() {
  if (state.isPlaying) pausePlayback();
  else startPlayback();
}

// =========================================================================
// CROWD QR + VJ VISUALIZER + SHARE CRATE
// =========================================================================
const partyChannel = ('BroadcastChannel' in window) ? new BroadcastChannel(`apex_party_${PARTY_ROOM}`) : null;
if (partyChannel) {
  partyChannel.onmessage = e => {
    if (e.data?.type === 'CROWD_SYNC') {
      state.crowdRequests = e.data.requests || [];
      applyTopCrowdVoteToNextSlot();
      renderCrowdVotes();
    }
  };
}

function broadcastCrowdState() {
  localStorage.setItem(`apex_crowd_${PARTY_ROOM}`, JSON.stringify(state.crowdRequests));
  if (partyChannel) partyChannel.postMessage({ type: 'CROWD_SYNC', requests: state.crowdRequests });
  const badge = document.getElementById('crowd-badge');
  if (badge) {
    badge.style.display = state.crowdRequests.length ? 'inline' : 'none';
    badge.textContent = `(${state.crowdRequests.length})`;
  }
}

function applyTopCrowdVoteToNextSlot() {
  if (!state.crowdRequests.length || !state.tracks.length) return;
  state.crowdRequests.sort((a, b) => b.votes - a.votes);
  const topReq = state.crowdRequests[0];
  const existingIdx = state.tracks.findIndex(t => t.id === topReq.track.id);
  if (existingIdx === state.currentIdx + 1) return;
  if (existingIdx > -1) {
    const [moved] = state.tracks.splice(existingIdx, 1);
    if (existingIdx < state.currentIdx) state.currentIdx--;
    state.tracks.splice(state.currentIdx + 1, 0, moved);
  } else {
    state.tracks.splice(state.currentIdx + 1, 0, topReq.track);
  }
  renderPlayer();
}

function getGuestRoomUrl() {
  const customIp = document.getElementById('lan-ip-input')?.value.trim();
  const base = customIp
    ? `${window.location.protocol}//${customIp}:${window.location.port || '8000'}${window.location.pathname}`
    : `${window.location.origin}${window.location.pathname}`;
  return `${base}?party=${PARTY_ROOM}&guest=1`;
}

function updateQrCodeImage() {
  const url = getGuestRoomUrl();
  const qrImg = document.getElementById('qr-code-img');
  if (qrImg) qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=6&data=${encodeURIComponent(url)}`;
}

function renderCrowdVotes() {
  const list = document.getElementById('crowd-vote-list');
  if (!list) return;
  list.innerHTML = '';
  if (!state.crowdRequests.length) {
    list.innerHTML = `<div style="color:#777;font-size:13px;padding:10px 0;">No crowd requests yet. Search above or scan the QR code to vote!</div>`;
    return;
  }
  state.crowdRequests.sort((a, b) => b.votes - a.votes);
  state.crowdRequests.forEach((req, idx) => {
    const row = document.createElement('div');
    row.className = 'cue-item';
    row.innerHTML = `
      <div>
        <div style="font-family:var(--font-display);font-size:19px;">#${idx + 1} · ${req.track.title}</div>
        <div style="font-size:12px;color:#888;">${req.track.artist}</div>
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        <span class="vote-badge">▲ ${req.votes} VOTES</span>
        <button class="pill-btn lime">+1 VOTE</button>
      </div>
    `;
    row.querySelector('button').onclick = () => {
      req.votes++;
      applyTopCrowdVoteToNextSlot();
      broadcastCrowdState();
      renderCrowdVotes();
    };
    list.appendChild(row);
  });
}

const vjCanvas = document.getElementById('vj-canvas');
const vjCtx = vjCanvas.getContext('2d');
let vjAngle = 0;

function toggleVjMode(forceVal = null) {
  state.vjOpen = forceVal !== null ? forceVal : !state.vjOpen;
  document.getElementById('vj-overlay').classList.toggle('open', state.vjOpen);
  if (state.vjOpen) {
    vjCanvas.width = window.innerWidth;
    vjCanvas.height = window.innerHeight;
  }
}

window.addEventListener('resize', () => {
  if (state.vjOpen) {
    vjCanvas.width = window.innerWidth;
    vjCanvas.height = window.innerHeight;
  }
});

function drawVjFrame(subEnergy, kickDelta) {
  if (!state.vjOpen) return;
  const w = vjCanvas.width, h = vjCanvas.height;
  const cx = w / 2, cy = h / 2;
  const accent = getComputedStyle(document.body).getPropertyValue('--accent').trim() || '#C8FF00';
  const secondary = getComputedStyle(document.body).getPropertyValue('--accent-secondary').trim() || '#FFFFFF';

  if (state.vjStrobe && kickDelta > 0.14) {
    vjCtx.fillStyle = accent;
    vjCtx.globalAlpha = 0.22;
    vjCtx.fillRect(0, 0, w, h);
    vjCtx.globalAlpha = 1;
  } else {
    vjCtx.fillStyle = 'rgba(3, 3, 3, 0.24)';
    vjCtx.fillRect(0, 0, w, h);
  }

  vjAngle += 0.008 + subEnergy * 0.03;
  for (let r = 1; r <= 7; r++) {
    const radius = ((r / 7) * Math.min(w, h) * 0.44) + subEnergy * 55 * (r % 2 === 0 ? 1 : -0.6);
    vjCtx.beginPath();
    vjCtx.arc(cx, cy, Math.max(20, radius), 0, Math.PI * 2);
    vjCtx.strokeStyle = r % 2 === 0 ? accent : secondary;
    vjCtx.lineWidth = 1.5 + subEnergy * 3;
    vjCtx.globalAlpha = 0.22 + (r / 7) * 0.45;
    vjCtx.stroke();
  }
  vjCtx.globalAlpha = 1;

  const t = state.tracks[state.currentIdx];
  if (t) {
    vjCtx.save();
    vjCtx.translate(cx, cy);
    vjCtx.textAlign = 'center';
    vjCtx.fillStyle = secondary;
    vjCtx.font = `900 ${Math.min(72, Math.floor(w * 0.055))}px Anton, Impact, sans-serif`;
    vjCtx.fillText(t.title.slice(0, 32), 0, 10);
    vjCtx.fillStyle = accent;
    vjCtx.font = `700 20px Oswald, sans-serif`;
    vjCtx.fillText(`${t.artist.toUpperCase()}  ·  ${t.bpm || 124} BPM`, 0, 46);
    vjCtx.restore();
  }
}

function buildCratePayload() {
  return {
    v: 15,
    theme: state.theme,
    langs: Array.from(state.selectedLangs),
    genres: Array.from(state.selectedGenres),
    tracks: state.tracks.slice(0, 35)
  };
}

function encodeCrateHash() {
  const json = JSON.stringify(buildCratePayload());
  const b64 = btoa(unescape(encodeURIComponent(json)));
  return `${window.location.origin}${window.location.pathname}#crate=${b64}`;
}

function tryLoadCrateFromHash() {
  const hash = window.location.hash || '';
  if (!hash.startsWith('#crate=')) return false;
  try {
    const payload = JSON.parse(decodeURIComponent(escape(atob(hash.replace('#crate=', '')))));
    if (payload.theme && ['lime', 'teal'].includes(payload.theme)) {
      state.theme = payload.theme;
      document.body.setAttribute('data-theme', payload.theme);
    }
    if (Array.isArray(payload.tracks) && payload.tracks.length) {
      state.tracks = payload.tracks;
      return true;
    }
  } catch (e) {}
  return false;
}

// =========================================================================
// UI RENDERERS & NAVIGATION
// =========================================================================
function goStep(stepNum, autoStartAudio = false) {
  const prevStep = state.currentStep;
  const goingBack = stepNum < prevStep;
  state.currentStep = stepNum;

  document.getElementById('liquid-backdrop').style.display = stepNum === 0 ? 'none' : 'block';

  if (stepNum === 1) renderStep1();
  if (stepNum === 2) renderArtists();
  if (stepNum === 3) {
    if (!state.tracks.length) fetchMoreTracksFromDatabase(true, 40);
    else renderSetlist();
  }
  if (stepNum === 4) {
    if (!state.tracks.length) {
      fetchMoreTracksFromDatabase(true, 40).then(() => { if (autoStartAudio) loadTrack(0, true); });
    } else {
      renderPlayer();
      if (autoStartAudio) loadTrack(state.currentIdx, true);
    }
  }

  const nav = document.getElementById('wizard-nav');
  if (stepNum >= 1 && stepNum <= 3) {
    nav.classList.add('show');
    document.getElementById('step-progress-line').style.width = `${(stepNum / 4) * 100}%`;
    [1, 2, 3, 4].forEach(n => {
      const dot = document.getElementById(`pill-step-${n}`);
      dot.classList.remove('current', 'done');
      if (n === stepNum) dot.classList.add('current');
      else if (n < stepNum) dot.classList.add('done');
    });
  } else {
    nav.classList.remove('show');
  }

  const target = document.getElementById(STEP_IDS[stepNum]);
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active', 'visible', 'from-left'));
  if (goingBack) target.classList.add('from-left');
  target.classList.add('active');
  requestAnimationFrame(() => requestAnimationFrame(() => target.classList.add('visible')));
}

function renderStep1() {
  const langWrap = document.getElementById('language-chips');
  langWrap.innerHTML = '';
  LANGUAGES.forEach((l, i) => {
    const chip = document.createElement('button');
    chip.className = 'lang-chip stagger-item' + (state.selectedLangs.has(l.id) ? ' selected' : '');
    chip.style.setProperty('--i', i);
    chip.textContent = l.label;
    chip.onclick = () => {
      if (state.selectedLangs.has(l.id)) state.selectedLangs.delete(l.id);
      else state.selectedLangs.add(l.id);
      renderStep1();
    };
    langWrap.appendChild(chip);
  });

  const genreGrid = document.getElementById('genre-grid');
  genreGrid.innerHTML = '';
  GENRES.forEach((g, i) => {
    const card = document.createElement('div');
    card.className = 'vibe-card stagger-item' + (state.selectedGenres.has(g.id) ? ' selected' : '');
    card.style.setProperty('--i', i);
    card.innerHTML = `<div class="vibe-card-title">${g.label}</div><div class="vibe-card-count">${g.tag}</div>`;
    card.onclick = () => {
      if (state.selectedGenres.has(g.id)) state.selectedGenres.delete(g.id);
      else state.selectedGenres.add(g.id);
      renderStep1();
    };
    genreGrid.appendChild(card);
  });
}

function getVisibleArtistsPool() {
  const query = document.getElementById('artist-search').value.trim().toLowerCase();
  const dynamicPool = new Set(state.customArtists);
  const activeLangs = state.selectedLangs.size ? Array.from(state.selectedLangs) : LANGUAGES.map(l => l.id);
  activeLangs.forEach(langId => {
    const found = LANGUAGES.find(l => l.id === langId);
    if (found) found.artists.forEach(a => dynamicPool.add(a));
  });
  if (query) LANGUAGES.forEach(l => l.artists.forEach(a => dynamicPool.add(a)));
  return Array.from(dynamicPool).filter(a => !query || a.toLowerCase().includes(query));
}

function renderArtists() {
  const pool = getVisibleArtistsPool();
  const container = document.getElementById('artist-pills');
  container.innerHTML = '';
  pool.forEach((name, i) => {
    const isRetro = RETRO_LEGENDS.has(name);
    const pill = document.createElement('button');
    pill.className = 'artist-pill stagger-item' + (state.selectedArtists.has(name) ? ' selected' : '') + (isRetro ? ' retro-tag' : '');
    pill.style.setProperty('--i', Math.min(i, 28));
    pill.textContent = isRetro ? `★ ${name}` : name;
    pill.onclick = () => {
      if (state.selectedArtists.has(name)) state.selectedArtists.delete(name);
      else state.selectedArtists.add(name);
      renderArtists();
    };
    container.appendChild(pill);
  });
}

function renderSetlist() {
  const list = document.getElementById('track-list');
  list.innerHTML = '';
  const langTxt = Array.from(state.selectedLangs).join(' + ') || 'GLOBAL';
  document.getElementById('setlist-summary').textContent = `${state.tracks.length} FULL-LENGTH TRACKS · ${langTxt.toUpperCase()}`;

  state.tracks.forEach((t, idx) => {
    const row = document.createElement('div');
    row.className = 'track-row stagger-item' + (idx === state.currentIdx ? ' is-current' : '');
    row.style.setProperty('--i', Math.min(idx, 18));
    row.draggable = true;

    let barsHtml = '';
    for (let b = 1; b <= 10; b++) {
      barsHtml += `<span class="ebar${b <= t.energy ? ' active' : ''}" style="height:${6 + b * 1.5}px"></span>`;
    }
    const artHtml = t.artwork ? `<img src="${t.artwork}" class="track-art" alt="" onerror="this.style.display='none'" />` : `<div class="track-art"></div>`;

    row.innerHTML = `
      <div class="drag-dots">⋮⋮</div>
      <div class="track-num">${idx + 1}</div>
      ${artHtml}
      <div class="track-info" style="cursor:pointer;">
        <div class="track-title-row">
          <span class="track-title">${t.title}</span>
          <span class="stream-badge">${t.source || 'FULL TRACK'} (${fmtTime(t.duration)})</span>
        </div>
        <div class="track-artist">${t.artist}</div>
      </div>
      <span class="bpm-tag">${t.bpm || 124} BPM</span>
      <div class="energy-bars">${barsHtml}</div>
      <div class="track-time-range">${fmtTime(t.inSec)}-${fmtTime(t.outSec)}</div>
      <button class="remove-track-btn" title="Remove">✕</button>
    `;

    row.querySelector('.track-info').onclick = () => { state.currentIdx = idx; goStep(4, true); };
    row.querySelector('.remove-track-btn').onclick = e => {
      e.stopPropagation();
      state.tracks.splice(idx, 1);
      if (state.currentIdx >= state.tracks.length) state.currentIdx = 0;
      renderSetlist();
    };
    list.appendChild(row);
  });
}

function generateWaveform(seedStr) {
  let seed = 0;
  for (let c = 0; c < String(seedStr).length; c++) seed += String(seedStr).charCodeAt(c);
  const bars = [];
  for (let i = 0; i < 92; i++) {
    const envelope = Math.sin((i / 92) * Math.PI);
    const raw = Math.abs(Math.sin(i * 0.42 + seed) * Math.cos(i * 0.17 - seed * 0.5));
    bars.push(Math.max(10, Math.min(96, Math.round((raw * 0.78 + envelope * 0.32) * 95))));
  }
  state.waveHeights = bars;
}

function renderPlayer() {
  if (!state.tracks.length) return;
  const t = state.tracks[state.currentIdx];
  const nextT = state.tracks[(state.currentIdx + 1) % state.tracks.length];

  const langs = Array.from(state.selectedLangs).slice(0, 3).join(' · ') || 'GLOBAL';
  document.getElementById('active-filter-text').textContent = `${langs.toUpperCase()} · ${state.tracks.length} FULL TRACKS`;

  document.getElementById('active-deck-name').textContent = state.isDeckB ? 'DECK B' : 'DECK A';
  document.getElementById('cue-deck-name').textContent = state.isDeckB ? 'DECK A' : 'DECK B';
  document.getElementById('live-bpm-badge').textContent = `${t.bpm || 124} BPM`;
  document.getElementById('cue-bpm').textContent = nextT ? (nextT.bpm || 126) : 126;

  document.getElementById('now-title').textContent = t.title;
  document.getElementById('now-artist').textContent = t.artist;
  const cover = document.getElementById('now-cover');
  if (t.artwork) { cover.src = t.artwork; cover.classList.add('show'); }
  else { cover.classList.remove('show'); }

  document.getElementById('cue-title').textContent = nextT ? nextT.title : 'STREAMING...';
  document.getElementById('cue-artist').textContent = nextT ? nextT.artist : '';

  const effectiveDuration = Math.max(45, t.duration);
  document.getElementById('timer-readout').textContent = `${fmtTime(state.currentTime)} / ${fmtTime(effectiveDuration)}`;
  document.getElementById('timer-icon').textContent = state.isPlaying ? '❚❚' : '▶';
  document.getElementById('btn-timer-toggle').classList.toggle('paused-state', !state.isPlaying);

  document.getElementById('screen-player').classList.toggle('is-paused', !state.isPlaying);
  document.getElementById('paused-sub').textContent = `AT ${fmtTime(state.currentTime)} · SPACE OR TAP TO RESUME`;

  document.getElementById('transport-live-row').style.display = state.isPlaying ? 'grid' : 'none';
  document.getElementById('transport-paused-row').style.display = state.isPlaying ? 'none' : 'grid';

  const fullBtn = document.getElementById('btn-play-full');
  fullBtn.classList.toggle('active-full', state.playFull);
  fullBtn.textContent = state.playFull ? 'FULL TRACK ON' : 'PLAY FULL';

  const dispIn = state.playFull ? 0 : t.inSec;
  const dispOut = state.playFull ? effectiveDuration : t.outSec;

  const inPct = Math.max(0, Math.min(98, (dispIn / effectiveDuration) * 100));
  const outPct = Math.max(inPct + 2, Math.min(100, (dispOut / effectiveDuration) * 100));
  const curPct = Math.max(0, Math.min(100, (state.currentTime / effectiveDuration) * 100));

  document.getElementById('tag-in').style.left = `${inPct}%`;
  document.getElementById('tag-in').textContent = `IN ${fmtTime(dispIn)}`;
  document.getElementById('line-in').style.left = `${inPct}%`;

  document.getElementById('tag-out').style.left = `${outPct}%`;
  document.getElementById('tag-out').textContent = `OUT ${fmtTime(dispOut)}`;
  document.getElementById('line-out').style.left = `${outPct}%`;
  document.getElementById('playhead-line').style.left = `${curPct}%`;

  const barsWrap = document.getElementById('waveform-bars');
  if (barsWrap.children.length !== state.waveHeights.length) {
    barsWrap.innerHTML = state.waveHeights.map(h => `<div class="wbar" style="height:${h}%"></div>`).join('');
  }
  Array.from(barsWrap.children).forEach((bar, i) => {
    const pct = (i / state.waveHeights.length) * 100;
    const inWin = pct >= inPct && pct <= outPct;
    const isPlayed = pct <= curPct;
    bar.className = 'wbar' + (inWin ? ' in-window' : '') + (isPlayed ? ' played' : '');
  });
}

function visualizerLoop() {
  const nowTitle = document.getElementById('now-title');
  const pulse = document.getElementById('ambient-pulse');
  let subEnergy = 0;

  if (state.isPlaying) {
    const t = performance.now() * 0.0065;
    subEnergy = (Math.sin(t * 1.4) + 1) * 0.25;
    const barsWrap = document.getElementById('waveform-bars');
    const children = barsWrap.children;
    for (let i = 0; i < children.length; i++) {
      const rhythmWave = Math.sin(i * 0.28 - t) * 14 * (state.bassBoost ? 1.3 : 0.6);
      const base = state.waveHeights[i] || 28;
      children[i].style.height = `${Math.min(100, Math.max(8, base * 0.78 + rhythmWave))}%`;
    }
    if (pulse) {
      pulse.style.transform = `translate3d(-50%, -50%, 0) scale(${1 + subEnergy * 0.45})`;
      pulse.style.opacity = `${0.45 + subEnergy * 0.45}`;
    }
  } else if (nowTitle) {
    nowTitle.style.transform = 'translate3d(0, 0, 0) scale(1)';
  }

  drawVjFrame(subEnergy, subEnergy * 0.4);
  requestAnimationFrame(visualizerLoop);
}

const waveZone = document.getElementById('waveform-zone');
function getSecFromClientX(clientX) {
  const rect = waveZone.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  return Math.round(ratio * state.tracks[state.currentIdx].duration);
}
['tag-in', 'line-in'].forEach(id => {
  document.getElementById(id).addEventListener('mousedown', e => { e.stopPropagation(); state.draggingMarker = 'in'; });
});
['tag-out', 'line-out'].forEach(id => {
  document.getElementById(id).addEventListener('mousedown', e => { e.stopPropagation(); state.draggingMarker = 'out'; });
});
window.addEventListener('mousemove', e => {
  if (!state.draggingMarker) return;
  state.playFull = false;
  const t = state.tracks[state.currentIdx];
  const sec = getSecFromClientX(e.clientX);
  if (state.draggingMarker === 'in') {
    t.inSec = Math.min(sec, t.outSec - 5);
    state.currentTime = t.inSec;
    if (activeEngine === 'yt' && ytReady) ytPlayer.seekTo(t.inSec, true);
    else if (audioEl.src) audioEl.currentTime = t.inSec;
  } else {
    t.outSec = Math.max(sec, t.inSec + 5);
  }
  state.savedHooks[t.id] = { inSec: t.inSec, outSec: t.outSec };
  localStorage.setItem(MEMORY_KEY, JSON.stringify(state.savedHooks));
  renderPlayer();
});
window.addEventListener('mouseup', () => { state.draggingMarker = null; });

waveZone.addEventListener('click', e => {
  if (!state.isPlaying) { togglePlayPause(); return; }
  const rect = waveZone.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  const dur = state.tracks[state.currentIdx].duration;
  state.currentTime = ratio * dur;
  if (activeEngine === 'yt' && ytReady) ytPlayer.seekTo(state.currentTime, true);
  else if (audioEl.src) audioEl.currentTime = state.currentTime;
  renderPlayer();
});

document.getElementById('screen-welcome').onclick = () => goStep(1);
document.getElementById('link-song-lists').onclick = e => { e.stopPropagation(); fetchMoreTracksFromDatabase(true, 40); goStep(3); };
document.getElementById('btn-select-all-langs').onclick = () => { LANGUAGES.forEach(l => state.selectedLangs.add(l.id)); renderStep1(); };
document.getElementById('btn-clear-langs').onclick = () => { state.selectedLangs.clear(); state.selectedArtists.clear(); renderStep1(); };
document.getElementById('btn-clear-genres').onclick = () => { state.selectedGenres.clear(); renderStep1(); };
document.getElementById('btn-vibe-next').onclick = () => goStep(2);
document.getElementById('btn-artists-back').onclick = () => goStep(1);
document.getElementById('btn-clear-artists').onclick = () => { state.selectedArtists.clear(); renderArtists(); };
document.getElementById('btn-select-all-artists').onclick = () => { getVisibleArtistsPool().forEach(a => state.selectedArtists.add(a)); renderArtists(); };
document.getElementById('btn-select-retro-only').onclick = () => { getVisibleArtistsPool().forEach(a => { if (RETRO_LEGENDS.has(a)) state.selectedArtists.add(a); }); renderArtists(); };
document.getElementById('btn-add-custom-artist').onclick = () => {
  const inp = document.getElementById('artist-search');
  const val = inp.value.trim();
  if (!val) return;
  state.customArtists.unshift(val);
  state.selectedArtists.add(val);
  inp.value = '';
  renderArtists();
};
document.getElementById('artist-search').addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('btn-add-custom-artist').click(); });
document.getElementById('artist-search').oninput = renderArtists;
document.getElementById('btn-surprise').onclick = () => { state.selectedArtists.clear(); fetchMoreTracksFromDatabase(true, 40); goStep(3); };
document.getElementById('btn-artists-next').onclick = () => { fetchMoreTracksFromDatabase(true, 40); goStep(3); };
document.getElementById('btn-load-more-db').onclick = () => fetchMoreTracksFromDatabase(false, 40);

document.getElementById('btn-setlist-add').onclick = async () => {
  const inp = document.getElementById('setlist-add-input');
  if (!inp.value.trim()) return;
  const btn = document.getElementById('btn-setlist-add');
  btn.textContent = '...';
  await addCustomSongByQuery(inp.value);
  inp.value = '';
  btn.textContent = 'FETCH & ADD';
};
document.getElementById('setlist-add-input').addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('btn-setlist-add').click(); });

document.getElementById('btn-shuffle-setlist').onclick = () => {
  for (let i = state.tracks.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [state.tracks[i], state.tracks[j]] = [state.tracks[j], state.tracks[i]];
  }
  state.currentIdx = 0;
  renderSetlist();
};

document.getElementById('btn-approve-play').onclick = () => goStep(4, true);
document.getElementById('deck-cue-preview').onclick = skipTrack;
document.getElementById('btn-timer-toggle').onclick = togglePlayPause;
document.getElementById('btn-resume').onclick = togglePlayPause;
document.getElementById('btn-skip').onclick = skipTrack;
document.getElementById('btn-play-full').onclick = togglePlayFullTrack;

document.getElementById('btn-auto-dj').onclick = () => {
  state.autoDj = !state.autoDj;
  const btn = document.getElementById('btn-auto-dj');
  btn.classList.toggle('active', state.autoDj);
  btn.textContent = state.autoDj ? '🤖 AUTO-DJ: ON' : '🤖 AUTO-DJ: OFF';
};
document.getElementById('btn-loop-hook').onclick = () => {
  state.loopHook = !state.loopHook;
  const btn = document.getElementById('btn-loop-hook');
  btn.classList.toggle('active', state.loopHook);
  btn.textContent = state.loopHook ? '🔁 LOOPING' : '🔁 LOOP';
};
document.getElementById('btn-bass-boost').onclick = () => {
  state.bassBoost = !state.bassBoost;
  document.getElementById('btn-bass-boost').textContent = state.bassBoost ? '🔊 BASS + SHAKE: ON' : '🔈 BASS FLAT';
  if (bassFilter) bassFilter.gain.value = state.bassBoost ? 8.0 : 0;
};
document.getElementById('btn-trans-fx').onclick = () => {
  state.transModeIdx = (state.transModeIdx + 1) % TRANS_MODES.length;
  document.getElementById('btn-trans-fx').textContent = `⚡ CUT FX: ${TRANS_MODES[state.transModeIdx]}`;
};
document.getElementById('tempo-slider').oninput = e => {
  state.tempo = Number(e.target.value);
  audioEl.playbackRate = state.tempo;
  if (ytReady && ytPlayer) ytPlayer.setPlaybackRate(state.tempo);
  document.getElementById('tempo-val').textContent = `${state.tempo.toFixed(2)}x`;
};
document.getElementById('btn-remove-next').onclick = () => {
  if (state.tracks.length <= 1) return;
  const nextIdx = (state.currentIdx + 1) % state.tracks.length;
  const removed = state.tracks.splice(nextIdx, 1)[0];
  if (nextIdx < state.currentIdx) state.currentIdx--;
  document.getElementById('agent-text').textContent = `REMOVED ${removed.title} FROM UP NEXT`;
  renderPlayer();
};

document.querySelectorAll('.fx-pad').forEach(pad => {
  pad.onclick = () => {
    triggerDjFx(pad.dataset.fx);
    pad.classList.add('hit');
    setTimeout(() => pad.classList.remove('hit'), 160);
  };
});

document.getElementById('btn-vj-mode').onclick = () => toggleVjMode(true);
document.getElementById('btn-vj-strobe').onclick = () => {
  state.vjStrobe = !state.vjStrobe;
  const btn = document.getElementById('btn-vj-strobe');
  btn.classList.toggle('active', state.vjStrobe);
  btn.textContent = state.vjStrobe ? '⚡ STROBE: ON' : '⚡ STROBE: OFF';
};

document.getElementById('btn-crowd-qr').onclick = () => { updateQrCodeImage(); renderCrowdVotes(); document.getElementById('qr-modal').classList.add('open'); };
document.getElementById('btn-update-qr-ip').onclick = updateQrCodeImage;
document.getElementById('btn-copy-guest-link').onclick = () => { navigator.clipboard?.writeText(getGuestRoomUrl()); };
document.getElementById('btn-open-guest-sim').onclick = () => window.open(getGuestRoomUrl(), '_blank');

let crowdSearchTimer = null;
document.getElementById('crowd-search-input').oninput = e => {
  clearTimeout(crowdSearchTimer);
  const q = e.target.value.trim();
  const box = document.getElementById('crowd-search-results');
  if (q.length < 2) { box.innerHTML = ''; return; }
  crowdSearchTimer = setTimeout(async () => {
    const hits = await queryMusicDatabases(q, 10, 0);
    box.innerHTML = '';
    hits.forEach(t => {
      const item = document.createElement('div');
      item.className = 'cue-item';
      item.innerHTML = `<div><div style="font-family:var(--font-display);font-size:18px;">${t.title}</div><div style="font-size:12px;color:#999;">${t.artist} · ${fmtTime(t.duration)}</div></div><button class="pill-btn accent">+ VOTE</button>`;
      item.onclick = () => {
        const existing = state.crowdRequests.find(r => r.track.title === t.title);
        if (existing) existing.votes++;
        else state.crowdRequests.push({ track: t, votes: 1 });
        applyTopCrowdVoteToNextSlot();
        broadcastCrowdState();
        renderCrowdVotes();
        box.innerHTML = '';
        document.getElementById('crowd-search-input').value = '';
      };
      box.appendChild(item);
    });
  }, 320);
};

function openShareModal() {
  document.getElementById('share-url-preview').value = encodeCrateHash();
  document.getElementById('share-modal').classList.add('open');
}
document.getElementById('btn-open-share-crate').onclick = openShareModal;
document.getElementById('btn-share-player').onclick = openShareModal;
document.getElementById('btn-copy-crate-url').onclick = () => {
  const url = encodeCrateHash();
  window.location.hash = url.split('#')[1];
  navigator.clipboard?.writeText(url);
};
document.getElementById('btn-download-crate-json').onclick = () => {
  const blob = new Blob([JSON.stringify(buildCratePayload(), null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `apex-party-crate-${Date.now()}.json`;
  a.click();
};
document.getElementById('import-crate-json').addEventListener('change', e => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const payload = JSON.parse(ev.target.result);
      if (Array.isArray(payload.tracks) && payload.tracks.length) {
        state.tracks = payload.tracks;
        state.currentIdx = 0;
        document.getElementById('share-modal').classList.remove('open');
        goStep(3);
      }
    } catch (err) {}
  };
  reader.readAsText(file);
});

let modalSearchTimer = null;
async function renderCueModal(filter = '') {
  const list = document.getElementById('cue-modal-list');
  list.innerHTML = '';
  const q = filter.trim();
  if (q.length >= 2) {
    list.innerHTML = `<div style="color:var(--accent);font-family:var(--font-cond);padding:10px;">SEARCHING FULL SONGS FOR "${q.toUpperCase()}"...</div>`;
    const dbMatches = await queryMusicDatabases(q, 16, 0);
    list.innerHTML = '';
    dbMatches.forEach(t => {
      const item = document.createElement('div');
      item.className = 'cue-item';
      item.innerHTML = `<div><div style="font-family:var(--font-display);font-size:20px;">${t.title}</div><div style="font-size:12px;color:#888;">${t.artist} · ${fmtTime(t.duration)} · ${t.source}</div></div><span style="color:var(--accent);font-family:var(--font-cond);font-weight:700;">+ CUE NEXT</span>`;
      item.onclick = () => {
        state.tracks.splice(state.currentIdx + 1, 0, t);
        document.getElementById('cue-modal').classList.remove('open');
        renderPlayer();
      };
      list.appendChild(item);
    });
    return;
  }
  state.tracks.slice(0, 40).forEach((t, idx) => {
    if (idx === state.currentIdx) return;
    const item = document.createElement('div');
    item.className = 'cue-item';
    item.innerHTML = `<div><div style="font-family:var(--font-display);font-size:20px;">${t.title}</div><div style="font-size:12px;color:#888;">${t.artist} · ${fmtTime(t.duration)}</div></div><span style="color:var(--accent);font-family:var(--font-cond);font-weight:700;">CUE NEXT</span>`;
    item.onclick = () => {
      const [picked] = state.tracks.splice(idx, 1);
      if (idx < state.currentIdx) state.currentIdx--;
      state.tracks.splice(state.currentIdx + 1, 0, picked);
      document.getElementById('cue-modal').classList.remove('open');
      renderPlayer();
    };
    list.appendChild(item);
  });
}

document.getElementById('btn-play-next').onclick = () => {
  const inp = document.getElementById('modal-live-search');
  inp.value = '';
  renderCueModal('');
  document.getElementById('cue-modal').classList.add('open');
  setTimeout(() => inp.focus(), 50);
};
document.getElementById('modal-live-search').oninput = e => {
  clearTimeout(modalSearchTimer);
  modalSearchTimer = setTimeout(() => renderCueModal(e.target.value), 320);
};
document.getElementById('btn-close-modal').onclick = () => document.getElementById('cue-modal').classList.remove('open');

document.getElementById('audio-upload').addEventListener('change', e => {
  Array.from(e.target.files || []).forEach((file, i) => {
    const cleanName = file.name.replace(/\.[^/.]+$/, '').toUpperCase();
    state.tracks.unshift({
      id: `local_${Date.now()}_${i}`,
      title: cleanName, artist: 'Local Upload',
      duration: 210, inSec: 15, outSec: 95, bpm: 126, energy: 9,
      audioUrl: URL.createObjectURL(file), isFullStream: true, source: 'LOCAL FULL'
    });
  });
  state.currentIdx = 0;
  renderSetlist();
});

window.addEventListener('keydown', e => {
  if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;
  if (state.currentStep === 0 && (e.code === 'Space' || e.key === 'Enter')) { e.preventDefault(); goStep(1); return; }
  if (e.key.toLowerCase() === 'v' && state.currentStep === 4) { e.preventDefault(); toggleVjMode(); return; }
  if (e.key === 'Escape' && state.vjOpen) { toggleVjMode(false); return; }
  if (state.currentStep !== 4) return;
  if (e.code === 'Space') { e.preventDefault(); togglePlayPause(); }
  else if (e.code === 'ArrowRight' || e.key.toLowerCase() === 'n') { e.preventDefault(); skipTrack(); }
  else if (e.key.toLowerCase() === 'f') { e.preventDefault(); togglePlayFullTrack(); }
  else if (['0', '1', '2', '3', '4'].includes(e.key)) {
    const map = { '0': 'zooop', '1': 'horn', '2': 'drop', '3': 'snare', '4': 'riser' };
    const pad = document.querySelector(`.fx-pad[data-fx="${map[e.key]}"]`);
    if (pad) pad.click();
  }
});

const loadedFromHash = tryLoadCrateFromHash();
renderThemePalettes();
renderStep1();
renderArtists();
visualizerLoop();

if (IS_GUEST_REMOTE) {
  updateQrCodeImage();
  renderCrowdVotes();
  document.getElementById('qr-modal').classList.add('open');
} else if (loadedFromHash) {
  goStep(3);
}
