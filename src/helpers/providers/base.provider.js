import axios from "axios";

class Provider {
  constructor(account_id) {
    const baseURL = "";
    this.instance = axios.create({
      baseURL,
    });
  }
}
