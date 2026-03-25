let allDrugs = [
    // {
    //     name: '',
    //     brands: [],
    //     notes: "",
    //     siblings: [],
    // },
    {
        name: 'Paracetamol',
        brands: ['Renedol', 'Kamadol', 'Cipladon', 'Xykaa', 'Pa12', 'Cetamol', 'Calpol', 'Tylenol'],
        notes: "Paracetamol (acetaminophen) is a common, over-the-counter analgesic and antipyretic used to relieve mild-to-moderate pain and reduce fever. It works by inhibiting prostaglandin synthesis in the brain with minimal anti-inflammatory effects. Safe when taken as directed, overdose can cause severe, fatal liver damage. Adults can typically take 500-1000mg every 4-6 hours, up to 4g daily.",
        siblings: ['Acetaminphen'],
    },
    {
        name: 'Metronindazole',
        brands: ['Metrogyl', 'Metroren', 'Axcel Metronindazole', 'Megyl', 'Metrogyl'],
        notes: "Metronidazole (Flagyl) is a nitroimidazole antibiotic/antiprotozoal treating anaerobic infections, BV, and giardiasis by breaking microbial DNA. Avoid alcohol during/3 days after treatment; can cause severe nausea.",
        siblings: ['Tinidazole', 'Secnidazole', 'Ornidazole', 'Clindamycin',],
    },
]

let allBrands = {
    // Metronidazole: {
    //     form: '',
    //     generics: '',
    //     wight: '',
    //     commonName: '',
    //     manufacturer: '', country: '',
    //     packSize: '100, 10 Strips',
    // },
    Coffrid: {
        generics: ['Acefylline Piperazine', 'Diphehydramine HCl'],
        form: 'Syrup',
        wight: '@5ml, 45mg, 8mg',
        commonName: 'Coffrid',
        manufacturer: 'Al-Fazal Pharma', country: 'Pakistan',
        packSize: '120ml bottle',
    },
    Metronidazole: {
        generics: 'Metronidazole',
        form: 'Tablet',
        wight: '400mg',
        commonName: 'Axcel Metronindazole',
        manufacturer: 'Kotra Parma', country: 'Malaysia',
        packSize: '100, 10 Strips',
    },
}