"use server";

import ICAL from 'ical.js';

export async function fetchCalendarEvents() {
  const url = 'https://www.vaisnavacalendar.info/ical/vadodara-india.ics';
  
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch ICS");
    const icsData = await response.text();
    
    const jcalData = ICAL.parse(icsData);
    const vcalendar = new ICAL.Component(jcalData);
    const vevents = vcalendar.getAllSubcomponents('vevent');
    
    const now = new Date();
    
    const parsedEvents = vevents
      .map((vevent: any) => {
        const event = new ICAL.Event(vevent);
        const startDate = event.startDate.toJSDate();
        const months = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
        
        return {
          date: `${months[startDate.getMonth()]} ${startDate.getDate()}`,
          day: startDate.getDate(),
          month: months[startDate.getMonth()],
          title: event.summary,
          description: event.description || "Divine holy day.",
          type: event.summary.toLowerCase().includes('ekadashi') ? 'fasting' : 'festival',
          fullDate: startDate
        };
      })
      .filter(event => event.fullDate >= now)
      .sort((a, b) => a.fullDate.getTime() - b.fullDate.getTime())
      .slice(0, 4);

    return { success: true, data: parsedEvents };
  } catch (error) {
    console.error("Error parsing iCal with ical.js:", error);
    return { success: false, error: "Failed to fetch remote calendar" };
  }
}
