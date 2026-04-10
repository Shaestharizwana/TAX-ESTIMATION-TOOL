import React from 'react';

const TaxForm = ({ taxData, onInputChange, onCalculate, formatCurrency }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onCalculate();
  };

  return (
    <div className="tax-form">
      <h2>Income & Deductions</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Annual Gross Income</label>
          <input
            type="number"
            value={taxData.annualIncome}
            onChange={(e) => onInputChange('annualIncome', e.target.value)}
            placeholder="Enter annual income"
            min="0"
            step="1000"
          />
          <small>{formatCurrency(taxData.annualIncome)}</small>
        </div>

        <div className="form-group">
          <label>Standard/Itemized Deductions</label>
          <input
            type="number"
            value={taxData.deductions}
            onChange={(e) => onInputChange('deductions', e.target.value)}
            placeholder="Enter total deductions"
            min="0"
            step="1000"
          />
          <small>Standard deduction for 2024: $14,600 (single) / $29,200 (married)</small>
        </div>

        <div className="form-group">
          <label>Retirement Contributions (401k, IRA)</label>
          <input
            type="number"
            value={taxData.retirementContribution}
            onChange={(e) => onInputChange('retirementContribution', e.target.value)}
            placeholder="Enter retirement contributions"
            min="0"
            step="1000"
          />
        </div>

        <div className="form-group">
          <label>Health Insurance Premiums</label>
          <input
            type="number"
            value={taxData.healthInsurancePremium}
            onChange={(e) => onInputChange('healthInsurancePremium', e.target.value)}
            placeholder="Enter health insurance premiums"
            min="0"
            step="1000"
          />
        </div>

        <div className="form-group">
          <label>Tax Credits</label>
          <input
            type="number"
            value={taxData.taxCredits}
            onChange={(e) => onInputChange('taxCredits', e.target.value)}
            placeholder="Enter tax credits"
            min="0"
            step="500"
          />
          <small>Credits directly reduce your tax bill</small>
        </div>

        <div className="form-group">
          <label>Filing Status</label>
          <select
            value={taxData.filingStatus}
            onChange={(e) => onInputChange('filingStatus', e.target.value)}
          >
            <option value="single">Single</option>
            <option value="married">Married Filing Jointly</option>
            <option value="headOfHousehold">Head of Household</option>
          </select>
        </div>

        <button type="submit" className="calculate-btn">
          Calculate Estimated Tax
        </button>
      </form>
    </div>
  );
};

export default TaxForm;