const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Deal = require('./models/Deal');
const connectDB = require('./config/db');

dotenv.config();

const deals = [
    {
        title: "AWS Activate",
        description: "$1,000 in AWS Credits for 2 years.",
        discountCode: "STARTUP2024",
        link: "https://aws.amazon.com/activate/",
        category: "Cloud",
        isLocked: true,
        logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg"
    },
    {
        title: "HubSpot for Startups",
        description: "30% off HubSpot Growth Suite.",
        discountCode: "HUBSPOT30",
        link: "https://www.hubspot.com/startups",
        category: "Marketing",
        isLocked: false,
        logo: "https://upload.wikimedia.org/wikipedia/commons/1/15/HubSpot_Logo_2016.svg"
    },
    {
        title: "Notion Plus",
        description: "6 months free of Notion Plus with AI.",
        discountCode: "NOTIONAI",
        link: "https://www.notion.so/startups",
        category: "Productivity",
        isLocked: true,
        logo: "https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png"
    },
    {
        title: "Mixpanel",
        description: "$50,000 in credits for product analytics.",
        discountCode: "DATADRIVEN",
        link: "https://mixpanel.com/startups",
        category: "Analytics",
        isLocked: true,
        logo: "https://upload.wikimedia.org/wikipedia/commons/3/36/Mixpanel_logo.png"
    }
];

const seedData = async () => {
    try {
        await connectDB();
        await Deal.deleteMany();
        await Deal.insertMany(deals);
        console.log('Deals imported!');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedData();
