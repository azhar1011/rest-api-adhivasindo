const axios = require('axios');
require('dotenv').config();

const EXTERNAL_API = process.env.EXTERNAL_API;

const fetchExternalData = async () => {
  const response = await axios.get(EXTERNAL_API, { timeout: 10000 });
  const lines = response.data.DATA.trim().split('\n');
  const headers = lines[0].split('|');
  return lines.slice(1).map(line => {
    const parts = line.split('|');
    const obj = {};
    headers.forEach((h, i) => { obj[h] = parts[i] || ''; });
    return obj;
  });
};

const searchByNama = async (req, res) => {
  try {
    const { nama } = req.params;
    const records = await fetchExternalData();
    const result = records.filter(r => r.NAMA.toLowerCase().includes(nama.toLowerCase()));
    if (result.length === 0) {
      return res.status(404).json({ RC: 404, RCM: 'Not Found', message: `Data NAMA "${nama}" tidak ditemukan.`, data: [] });
    }
    return res.status(200).json({ RC: 200, RCM: 'OK', message: `Ditemukan ${result.length} data.`, data: result });
  } catch (error) {
    return res.status(500).json({ RC: 500, RCM: 'Internal Server Error', message: error.message });
  }
};

const searchByNim = async (req, res) => {
  try {
    const { nim } = req.params;
    const records = await fetchExternalData();
    const result = records.filter(r => r.NIM === nim);
    if (result.length === 0) {
      return res.status(404).json({ RC: 404, RCM: 'Not Found', message: `Data NIM "${nim}" tidak ditemukan.`, data: [] });
    }
    return res.status(200).json({ RC: 200, RCM: 'OK', message: `Ditemukan ${result.length} data.`, data: result });
  } catch (error) {
    return res.status(500).json({ RC: 500, RCM: 'Internal Server Error', message: error.message });
  }
};

const searchByYmd = async (req, res) => {
  try {
    const { ymd } = req.params;
    const records = await fetchExternalData();
    const result = records.filter(r => r.YMD === ymd);
    if (result.length === 0) {
      return res.status(404).json({ RC: 404, RCM: 'Not Found', message: `Data YMD "${ymd}" tidak ditemukan.`, data: [] });
    }
    return res.status(200).json({ RC: 200, RCM: 'OK', message: `Ditemukan ${result.length} data.`, data: result });
  } catch (error) {
    return res.status(500).json({ RC: 500, RCM: 'Internal Server Error', message: error.message });
  }
};

module.exports = { searchByNama, searchByNim, searchByYmd };