function monthlySavings(payments, livingCost) {
    

    if (!Array.isArray(payments) || typeof livingCost !== "number") {
        return "invalid input";
    }

    let totalIncome = 0;

    for (let i = 0; i < payments.length; i++) {
        if (typeof payments[i] !== "number") {
            return "invalid input";
        }

        let income = payments[i];


        if (income >= 3000) {
            income = income - (income * 0.20);
        }

        totalIncome += income;
    }

    let savings = totalIncome - livingCost;

    if (savings < 0) {
        return "earn more";
    } else {
        return savings;
    }
}