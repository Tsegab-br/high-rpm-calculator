const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.post('/api/calculate', (req, res) => {
    try {
        const { principal, interestRate, years, monthlyContribution } = req.body;

        // Check if values exist and are valid numbers greater than zero
        if (!principal || !interestRate || !years || parseFloat(interestRate) === 0) {
            return res.status(400).json({ error: "Please enter valid numbers greater than 0." });
        }

        const P = parseFloat(principal);
        const r = parseFloat(interestRate) / 100 / 12;
        const t = parseFloat(years) * 12;
        const PMT = parseFloat(monthlyContribution) || 0;

        let totalSavings = P * Math.pow(1 + r, t) + PMT * ((Math.pow(1 + r, t) - 1) / r);
        let totalInvested = P + (PMT * t);
        let interestEarned = totalSavings - totalInvested;

        res.json({
            totalSavings: totalSavings.toFixed(2),
            totalInvested: totalInvested.toFixed(2),
            interestEarned: interestEarned.toFixed(2)
        });

    } catch (error) {
        res.status(500).json({ error: "An error occurred during calculation." });
    }
});

app.listen(PORT, () => {
    console.log(`High-RPM Finance Server is running seamlessly on port ${PORT}`);
});