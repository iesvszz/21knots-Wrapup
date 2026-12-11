/**
 * MILESTONES OF THE YEAR — Chapter Six, told as one voyage.
 *
 * One stop per month: how many projects came in, the design / technical split
 * and the work by domain. Source: 21Knots_2026_Project_Summary.xlsx
 * ("Summary" sheet for the monthly totals, "Tagged Data" for the domains,
 * by enquiry date). A project can carry more than one domain tag, so the tags
 * need not add up to the total. December runs to 10 December.
 * No client or vessel names are used anywhere in this file.
 */

export const voyageIntro = {
  label: 'Month by month, the work that shaped 2026.',
  title: ['Milestones', 'of the *year.*'],
  end: '2027',
};

export const voyageMonths = [
  { id: 'jan', n: '01', month: 'January', total: 20, design: 10, technical: 10, tags: [[6, "Other inspections"], [3, "UTM inspections"], [1, "Statutory compliance"], [1, "Conversions"], [1, "Feasibility studies"], [1, "Investigations"]] },
  { id: 'feb', n: '02', month: 'February', total: 31, design: 13, technical: 18, tags: [[8, "Other inspections"], [6, "UTM inspections"], [4, "Docking assignments"], [3, "Statutory compliance"]] },
  { id: 'mar', n: '03', month: 'March', total: 19, design: 10, technical: 9, tags: [[5, "UTM inspections"], [3, "Docking assignments"], [1, "Other inspections"], [1, "FEA"], [1, "Feasibility studies"], [1, "Product development"], [1, "Flag & manuals"]] },
  { id: 'apr', n: '04', month: 'April', total: 24, design: 12, technical: 12, tags: [[6, "Other inspections"], [4, "Docking assignments"], [3, "UTM inspections"], [2, "FEA"], [1, "Statutory compliance"], [1, "Loadicator projects"]] },
  { id: 'may', n: '05', month: 'May', total: 26, design: 11, technical: 15, tags: [[6, "UTM inspections"], [3, "Other inspections"], [3, "Docking assignments"], [2, "Statutory compliance"], [2, "Conversions"], [2, "Loadicator projects"], [1, "FEA"], [1, "Feasibility studies"], [1, "Product development"]] },
  { id: 'jun', n: '06', month: 'June', total: 24, design: 7, technical: 17, tags: [[7, "Other inspections"], [6, "UTM inspections"], [2, "Docking assignments"], [1, "Statutory compliance"], [1, "Investigations"]] },
  { id: 'jul', n: '07', month: 'July', total: 21, design: 10, technical: 11, tags: [[7, "UTM inspections"], [3, "Other inspections"], [3, "Docking assignments"], [2, "FEA"], [2, "Conversions"], [1, "Statutory compliance"], [1, "Product development"], [1, "Flag & manuals"]] },
  { id: 'aug', n: '08', month: 'August', total: 29, design: 10, technical: 19, tags: [[12, "UTM inspections"], [4, "Other inspections"], [1, "Docking assignments"], [1, "Feasibility studies"], [1, "Product development"], [1, "Flag & manuals"]] },
  { id: 'sep', n: '09', month: 'September', total: 15, design: 7, technical: 8, tags: [[5, "Other inspections"], [2, "UTM inspections"], [1, "FEA"], [1, "Conversions"]] },
  { id: 'oct', n: '10', month: 'October', total: 27, design: 17, technical: 10, tags: [[4, "UTM inspections"], [4, "Other inspections"], [3, "Docking assignments"], [2, "Statutory compliance"], [2, "FEA"], [2, "Conversions"], [1, "Feasibility studies"], [1, "Loadicator projects"], [1, "Pilot transfer"]] },
  { id: 'nov', n: '11', month: 'November', total: 11, design: 6, technical: 5, tags: [[3, "UTM inspections"], [2, "Statutory compliance"], [1, "Other inspections"], [1, "Docking assignments"], [1, "Flag & manuals"]] },
  { id: 'dec', n: '12', month: 'December', total: 8, design: 5, technical: 3, tags: [[2, "UTM inspections"], [1, "FEA"], [1, "Product development"], [1, "Investigations"]], soFar: true },
];
