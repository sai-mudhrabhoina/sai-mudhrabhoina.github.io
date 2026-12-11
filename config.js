/* Edit this file to change the links and notes. Everything else stays as it is.

   1) EMBED: after publishing each report to the web in Power BI, paste its link
      between the quotes. Use the link that starts with https://app.powerbi.com/view?r=...
      A "Live report" block appears on a dashboard's page only once its link is set.

   2) NOTES: two short lines per dashboard, in your own words. Leave a line empty
      and it will not appear on the page. */

window.EMBED = {
  ccos: "",
  tac:  "",
  oat:  "",
  tu:   "",
  ba:   ""
};

window.NOTES = {
  ccos: {
    problem: "Cost to serve was hard to see by customer, job site, product and project, so the most expensive customers went unnoticed.",
    role: "Designed the data model and DAX measures, and the what-if targets for load size and time on site."
  },
  tac: {
    problem: "It was hard to see how each truck compared with the fleet, or what closing the gap to target was worth.",
    role: "Built the fleet comparison and the dollar value of reaching target for each truck."
  },
  oat: {
    problem: "Order cancelations and late changes were not tracked against the truck hours and dollars they cost.",
    role: "Built the order tracker and its cost measures, including cancelation reasons."
  },
  tu: {
    problem: "Nobody could see how much of each truck's time was used, or what the unused time was worth.",
    role: "Built the usage views by plant, ownership and capacity, and the opportunity calculation."
  },
  ba: {
    problem: "Batches were not checked against their target recipe, so the cost of variation was not visible.",
    role: "Built the batch comparison and the cost impact by material and plant."
  }
};
