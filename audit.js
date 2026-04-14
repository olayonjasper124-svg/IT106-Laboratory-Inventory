const express = require('express');
const cors = require('cors');
const fs = require('fs'); 

const app = express();
app.use(cors());
app.use(express.json());

app.post('/log', (req, res) => {
    const actionMessage = req.body.message;
    const currentTime = new Date().toLocaleString();
    console.log(`[AUDIT LOG - ${currentTime}]: ${actionMessage}`);
    res.send({ status: 'Success' });
});

app.get('/export', (req, res) => {
    fs.readFile('db.json', 'utf8', (err, data) => {
        if (err) return res.status(500).send("Error reading db.json");
        
        const jsonData = JSON.parse(data);
        const equipments = jsonData.equipments;

        let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
        xml += '<?xml-stylesheet type="text/xsl" href="style.xsl"?>\n';
        xml += '<inventory>\n';
        
        equipments.forEach(item => {
            xml += '  <equipment>\n';
            xml += `    <id>${item.id}</id>\n`;
            xml += `    <itemName>${item.itemName}</itemName>\n`;
            xml += `    <category>${item.category}</category>\n`;
            xml += `    <status>${item.status}</status>\n`;
            xml += '  </equipment>\n';
        });
        
        xml += '</inventory>';

        fs.writeFile('report.xml', xml, (err) => {
            if (err) return res.status(500).send("Error saving XML file");
            console.log('✅ XML Report Successfully Generated!');
            res.send({ status: 'Success' });
        });
    });
});

app.listen(4000, () => {
    console.log('✅ Audit Service & XML Converter running on http://localhost:4000');
});