import axios from "axios";
import { mockAdapter } from "./mock-adapter";

export const apiAxios = axios.create({ baseURL: "/api", adapter: mockAdapter });
