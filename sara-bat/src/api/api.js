const BASE_URL = "http://localhost:3001";

const getToken = () => localStorage.getItem("token");

const authHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getToken()}`
});

export async function login(username, password) {
  try {
    const res = await fetch(`${BASE_URL}/users/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (!res.ok) { console.error("Server error:", data); return null; }
    const { password: _, token, ...userWithoutPassword } = data;
    if (token) localStorage.setItem("token", token);
    return userWithoutPassword;
  } catch (error) {
    console.error("Login error:", error);
    return null;
  }
}

export async function signUp(username, password) {
  try {
    const res = await fetch(`${BASE_URL}/users/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (!res.ok) { console.error("Server error:", data); return null; }
    const { password: _, token, ...userWithoutPassword } = data;
    if (token) localStorage.setItem("token", token);
    return userWithoutPassword;
  } catch (error) {
    console.error("SignUp error:", error);
    return null;
  }
}

export async function createUser(username, password) {
  try {
    const res = await fetch(`${BASE_URL}/users/createUser`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (!res.ok) { console.error("Server error:", data); return null; }
    const { password: _, ...userWithoutPassword } = data;
    return userWithoutPassword;
  } catch (error) {
    console.error("CreateUser error:", error);
    return null;
  }
}

export function getCurrentUser() {
  try {
    const user = localStorage.getItem("currentUser");
    if (!user) throw new Error("No current user");
    return JSON.parse(user);
  } catch (error) {
    return null;
  }
}

export async function toggleCompleted(todo) {
  try {
    const res = await fetch(`${BASE_URL}/todos/${todo.id}`, {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify({ completed: todo.completed ? 0 : 1 })
    });
    if (!res.ok) throw new Error("Network response was not ok");
    return await res.json();
  } catch (error) {
    console.error("ToggleCompleted error:", error);
    throw error;
  }
}

export async function getList(type, userId, start = 0, limit = 10, parentResourceId = null) {
  try {
    let url;
    if (type === "comments" && parentResourceId) {
      url = `${BASE_URL}/posts/${parentResourceId}/comments`;
    } else {
      url = `${BASE_URL}/${type}`;
    }
    if (userId) url += `?userId=${userId}`;

    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch ${type}`);
    return await res.json();
  } catch (error) {
    console.error(`Error fetching ${type}:`, error);
    return [];
  }
}

export async function updateData(type, id, updatedBody) {
  try {
    const user = getCurrentUser();
    const url = `${BASE_URL}/${type}/${id}?userId=${user?.id}`;
    const res = await fetch(url, {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify(updatedBody)
    });
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.message || "Network response was not ok");
    }
    return await res.json();
  } catch (error) {
    console.error("UpdateData error:", error);
    throw error;
  }
}

export async function deleteData(type, id) {
  try {
    const user = getCurrentUser();
    if (!user) throw new Error("User not found in localStorage. Please login again.");

    let url;
    if (type === "comments") {
      url = `${BASE_URL}/posts/comments/${id}`;
    } else {
      url = `${BASE_URL}/${type}/${id}?userId=${user.id}`;
    }

    const res = await fetch(url, {
      method: "DELETE",
      headers: authHeaders()
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || `Failed to delete ${type}`);
    }
    return true;
  } catch (error) {
    console.error("שגיאה בפונקציית deleteData:", error.message);
    throw error;
  }
}

export async function createData(type, newData) {
  try {
    const user = getCurrentUser();
    let url = `${BASE_URL}/${type}`;
    if (type === "comments" && newData.postId) {
      url = `${BASE_URL}/posts/${newData.postId}/comments`;
    }
    const bodyData = type === "comments" ? newData : { ...newData, userId: user?.id };

    const res = await fetch(url, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(bodyData)
    });
    if (!res.ok) throw new Error("Network response was not ok");
    return await res.json();
  } catch (error) {
    console.error("CreateData error:", error);
    throw error;
  }
}

export async function searchOne(type, value, fields = [], extraParams = {}) {
  try {
    const actualFields = fields.filter(f => f !== "all");
    const { postId, ...restParams } = extraParams;
    const params = new URLSearchParams(restParams);
    let url;
    if (type === "comments" && postId) {
      url = `${BASE_URL}/posts/${postId}/comments${params.toString() ? `?${params}` : ""}`;
    } else {
      url = `${BASE_URL}/${type}${params.toString() ? `?${params}` : ""}`;
    }
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch ${type}`);
    const data = await res.json();
    return data.filter(item =>
      actualFields.some(field =>
        item[field] && item[field].toString().toLowerCase().includes(value.toLowerCase())
      )
    );
  } catch (error) {
    console.error("SearchOne error:", error);
    return [];
  }
}
