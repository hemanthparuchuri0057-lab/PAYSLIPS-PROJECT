// Date and Paid Days Calculation
document.getElementById('payMonth').addEventListener('change', function () {
    const selectedDate = new Date(this.value);
    if (!isNaN(selectedDate)) {
        const year = selectedDate.getFullYear();
        const month = selectedDate.getMonth();
        
        // Calculate last day of the month
        const lastDay = new Date(year, month + 1, 0);
        
        // Format to DD.MM.YYYY
        const dd = String(lastDay.getDate()).padStart(2, '0');
        const mm = String(lastDay.getMonth() + 1).padStart(2, '0');
        const yyyy = lastDay.getFullYear();
        
        document.getElementById('payTo').value = `${dd}.${mm}.${yyyy}`;
        
        // Paid days is just the number of days in the month
        document.getElementById('paidDays').value = lastDay.getDate().toFixed(2);
    }
});

// Payroll Calculation
function calculatePayroll() {
    // 1. Fetch Inputs
    const basicPay = parseFloat(document.getElementById('basicPay').value) || 0;
    const mealCoupon = parseFloat(document.getElementById('mealCoupon').value) || 0;
    const profTax = parseFloat(document.getElementById('profTax').value) || 0;
    const medInsurance = parseFloat(document.getElementById('medInsurance').value) || 0;
    const sodexo = parseFloat(document.getElementById('sodexo').value) || 0;

    // 2. Earnings Calculations
    const hraCurrent = basicPay * 0.50;
    const totalEarningsCurrent = basicPay + hraCurrent + mealCoupon;

    // Update Earnings Current Period Fields
    document.getElementById('hraCurrent').value = hraCurrent.toFixed(2);
    document.getElementById('totalEarnings').value = totalEarningsCurrent.toFixed(2);

    // Earnings Year to Date
    const basicYear = basicPay * 12;
    const hraYear = hraCurrent * 12;
    const mealYear = mealCoupon * 12;
    const totalEarningsYear = totalEarningsCurrent * 12;

    document.getElementById('basicYear').textContent = basicYear.toFixed(2);
    document.getElementById('hraYear').textContent = hraYear.toFixed(2);
    document.getElementById('mealYear').textContent = mealYear.toFixed(2);
    document.getElementById('totalEarningsYear').textContent = totalEarningsYear.toFixed(2);

    // 3. Tax Calculation (Indian New Tax Regime 2023-24 / AY 2024-25)
    // Slabs:
    // 0 - 3L : 0%
    // 3L - 6L : 5%
    // 6L - 9L : 10%
    // 9L - 12L : 15%
    // 12L - 15L : 20%
    // > 15L : 30%
    // Rebate under 87A up to 7L (effectively 0 tax)
    // Standard deduction: 50,000
    
    let annualIncome = totalEarningsYear;
    let taxableIncome = Math.max(0, annualIncome - 50000); // Apply standard deduction
    let annualTax = 0;

    if (taxableIncome > 700000) {
        if (taxableIncome > 1500000) {
            annualTax += (taxableIncome - 1500000) * 0.30;
            taxableIncome = 1500000;
        }
        if (taxableIncome > 1200000) {
            annualTax += (taxableIncome - 1200000) * 0.20;
            taxableIncome = 1200000;
        }
        if (taxableIncome > 900000) {
            annualTax += (taxableIncome - 900000) * 0.15;
            taxableIncome = 900000;
        }
        if (taxableIncome > 600000) {
            annualTax += (taxableIncome - 600000) * 0.10;
            taxableIncome = 600000;
        }
        if (taxableIncome > 300000) {
            annualTax += (taxableIncome - 300000) * 0.05;
        }
    } else {
        annualTax = 0; // Rebate u/s 87A applies
    }

    const incomeTaxCurrent = annualTax / 12;
    const totalTaxCurrent = incomeTaxCurrent;

    // Update Taxes Current Period Fields
    document.getElementById('incomeTax').value = incomeTaxCurrent.toFixed(2);
    document.getElementById('totalTax').value = totalTaxCurrent.toFixed(2);

    // Taxes Year to Date
    const incomeTaxYear = annualTax;
    const totalTaxYear = annualTax;

    document.getElementById('incomeTaxYear').textContent = incomeTaxYear.toFixed(2);
    document.getElementById('totalTaxYear').textContent = totalTaxYear.toFixed(2);

    // 4. Deductions Calculations
    const pfCurrent = basicPay * 0.12;
    const totalDeductionCurrent = pfCurrent + profTax + medInsurance + sodexo;

    // Update Deductions Current Period Fields
    document.getElementById('pfCurrent').value = pfCurrent.toFixed(2);
    document.getElementById('totalDeduction').value = totalDeductionCurrent.toFixed(2);

    // Deductions Year to Date
    const pfYear = pfCurrent * 12;
    const profTaxYear = profTax * 12;
    const medYear = medInsurance * 12;
    const sodexoYear = sodexo * 12;
    const totalDeductionYear = totalDeductionCurrent * 12;

    document.getElementById('pfYear').textContent = pfYear.toFixed(2);
    document.getElementById('profTaxYear').textContent = profTaxYear.toFixed(2);
    document.getElementById('medYear').textContent = medYear.toFixed(2);
    document.getElementById('sodexoYear').textContent = sodexoYear.toFixed(2);
    document.getElementById('totalDeductionYear').textContent = totalDeductionYear.toFixed(2);

    // 5. Net Pay & Formula Table
    const netPay = totalEarningsCurrent - totalTaxCurrent - totalDeductionCurrent;

    document.getElementById('netPayFormula').value = netPay.toFixed(2);
    document.getElementById('totalEarningsFormula').value = totalEarningsCurrent.toFixed(2);
    document.getElementById('totalTaxFormula').value = totalTaxCurrent.toFixed(2);
    document.getElementById('totalDeductionFormula').value = totalDeductionCurrent.toFixed(2);
}
