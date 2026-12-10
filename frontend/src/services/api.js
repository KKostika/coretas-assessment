import axios from "axios";

const BASE_URL =
  "http://127.0.0.1:8000";

export async function getCampaigns(
  platform = ""
) {
  const url = platform
    ? `${BASE_URL}/campaigns?platform=${platform}`
    : `${BASE_URL}/campaigns`;

  const response =
    await axios.get(url);

  return response.data;
}

export async function getTotals() {
  const response =
    await axios.get(
      `${BASE_URL}/totals`
    );

  return response.data;
}

export async function getInsights() {
  const response =
    await axios.get(
      `${BASE_URL}/insights`
    );

  return response.data;
}

export async function previewCampaignPlan(
  payload
) {
  const response =
    await axios.post(
      `${BASE_URL}/planner/preview`,
      payload
    );

  return response.data;
}

export async function createCampaigns(
  plan
) {
  const response =
    await axios.post(
      `${BASE_URL}/create-campaigns`,
      plan
    );

  return response.data;
}