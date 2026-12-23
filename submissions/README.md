# NAGRIK

A civic reporting website for Lahore, in English and Urdu. By Team Traitors, for problem 6.

## Quaid's principle

We chose **discipline, duty and public service**. Because of it, NAGRIK does not stop at complaining:

- **Discipline:** every report has a clear status (Open, In progress or Resolved), so people can follow it to the end.
- **Duty:** residents report what they see and upvote the problems that matter most.
- **Public service:** people can join a clean-up or planting day and suggest improvements for their area.

## The problem

People in Lahore live with garbage, broken streetlights, water leaks and potholes. It can be hard to know where to report a problem, whether neighbours have already noticed it, or whether anyone is fixing it.

## Our solution

NAGRIK puts everything in one place. Residents report a problem with its location and a photo, see it on a map, follow its status, volunteer for community events, and share ideas.

## Who benefits

- **Residents**, who can report a problem and see what happens next.
- **Volunteers**, who can find events that still need people.
- **Community organisers**, who can see which problems get the most votes.
- **Urdu readers**, because every page works in Urdu, right to left.

## How to test it

**To run it:** download the project and open `app/index.html` in a browser. There is nothing to install. You need internet for the map and fonts.

1. **Welcome:** choose English or Urdu, then click **Continue as Judge / Guest**.
2. **Dashboard:** see the live totals, recent activity and reports by category.
3. **Issues:** click **Report an issue**, fill in the form and add a photo if you like. Upvote an issue, use the filters, and change an issue's status with its button.
4. **Map:** click a pin to see the problem. The colour shows the category and the symbol shows the status.
5. **Volunteer:** apply for an event. Keep the dummy CNIC and phone number, and use a made-up name and address. The joined count goes up.
6. **Suggestions:** post an idea and upvote another one.
7. **Admin:** open the **Admin** link at the bottom of the welcome page. Demo login: `admin` / `nagrik123`. Change an issue's status, search, and see volunteer applications.
8. **Refresh** any page. Your changes are still there.

**Good to know**

- This is a demo with no server. Data is saved only in your own browser, so another device will not show it.
- The admin login is only for the demo and does not protect anything.
- All reports, events and starting suggestions are made-up examples.
- CNIC, phone number and address are never saved. The volunteer's name is saved for the admin page.

## Credits

- Map: [Leaflet](https://leafletjs.com) 1.9.4, with map data from [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
- Fonts: Archivo and Noto Nastaliq Urdu, from Google Fonts.
- Icons and drawings: made in code for this project.
- Built with HTML, CSS and JavaScript, with help from the AI tools listed in `submission.yml`.
- We describe Quaid-e-Azam's principle in our own words. There are no direct quotes.
