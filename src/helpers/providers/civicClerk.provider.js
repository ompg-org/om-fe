import dayjs from "dayjs";

class CivicClerk {
  constructor(account_id) {
    this.baseURL = `https://${account_id}.v8.civicclerk.com/public-api`;
  }

  async get_meeting_list() {
    const eventsResponse = await fetch(
      `${this.baseURL}/Events?startDate=${dayjs().format("YYYY-MM-DD")}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
        mode: "no-cors",
      }
    );
    const meetingsResponse = await fetch(
      `${this.baseURL}/Meetings?startDate=${dayjs().format("YYYY-MM-DD")}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
        mode: "no-cors",
      }
    );

    const eventsRaw = await eventsResponse.text();
    // const meetingsRaw = await meetingsResponse.json();
    console.log(">>>>>events>>>>>>", eventsRaw);
    // console.log(">>>>>meetings>>>>>>", meetingsRaw);
  }
}

export default CivicClerk;
