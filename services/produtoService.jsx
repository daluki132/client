import axios from "axios";

export async function listProducts() {
 const { data } = await axios.get("http://localhost:8000/api/estoque");
 return data;
}

export async function createProducts(body) {
 const { data } = await axios.post("http://localhost:8000/api/estoque", body);
 return data;
}

export async function updateProducts(id, body) {
 const { data } = await axios.patch(`http://localhost:8000/api/estoque/${id}`, body);
 return data;
}

export async function getProducts(id) {
 const { data } = await axios.get(`http://localhost:8000/api/estoque/${id}`);
 return data;
}

export async function deleteProducts(id) {
    const { data } = await axios.delete(`http://localhost:8000/api/estoque/${id}`);
    return data
}