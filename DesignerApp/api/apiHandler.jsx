import { axiosClient } from "./apiClient";

/**
 * Designer API calls
 */

// Get all designers with optional filtering
export const getDesigners = async (params = {}) => {
    try {
        const response = await axiosClient.get("/designers", { params });
        return response;
    } catch (error) {
        throw error;
    }
};

// Add a new designer
export const addDesigner = async (data) => {
    try {
        const response = await axiosClient.post("/designers", data);
        return response;
    } catch (error) {
        throw error;
    }
};

// Update an existing designer
export const updateDesigner = async (id, data) => {
    try {
        const response = await axiosClient.put(`/designers/${id}`, data);
        return response;
    } catch (error) {
        throw error;
    }
};

// Delete a designer
export const deleteDesigner = async (id) => {
    try {
        const response = await axiosClient.delete(`/designers/${id}`);
        return response;
    } catch (error) {
        throw error;
    }
};

// You can still keep other necessary calls if they are used elsewhere,
// but for the Designer app, these are the core ones.
