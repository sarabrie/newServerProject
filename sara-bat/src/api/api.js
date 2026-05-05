const BASE_URL = "http://localhost:3001";

async function request(url, options = {}) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error("Network response was not ok");
  return res.json();
}

export async function login(username, password) {
  console.log("API: login called with username:", password);

  try {
    const res = await fetch(`${BASE_URL}/users/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json(); // תמיד לקרוא קודם

    if (!res.ok) {
      console.error("Server error:", data);
      return null;
    }

    const { password: _, ...userWithoutPassword } = data;
    return userWithoutPassword;

  } catch (error) {
    console.error("Login error:", error);
    return null;
  }
}

export async function signUp(username) {
  try {
    const res = await fetch(`${BASE_URL}/users/signUp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, password })
    });
   
    const data = await res.json(); // תמיד לקרוא קודם

    if (!res.ok) {
      console.error("Server error:", data);
      return null;
    }

    const { password: _, ...userWithoutPassword } = data;
    return userWithoutPassword;

  } catch (error) {
    console.error("Login error:", error);
    return null;
  }
}

export async function createUser(user) {
    try {
    const res = await fetch(`${BASE_URL}/users/createUser`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, password })
    });
   
    const data = await res.json(); // תמיד לקרוא קודם

    if (!res.ok) {
      console.error("Server error:", data);
      return null;
    }

    const { password: _, ...userWithoutPassword } = data;
    return userWithoutPassword;

  } catch (error) {
    console.error("Login error:", error);
    return null;
  }
}

export function getCurrentUser() {
  try {
    const user = localStorage.getItem("currentUser");
    if (!user) throw new Error("No current user");
    return JSON.parse(user);
  } catch (error) {
    console.error("GetCurrentUser error:", error);
    return null;
  }
}

export async function fetchUserData(endpoint) {
  try {
    const user = getCurrentUser();
    return await request(`${BASE_URL}/${endpoint}?userId=${user.id}`);
  } catch (error) {
    console.error("FetchUserData error:", error);
    return [];
  }
}

export async function toggleCompleted(todo) {
  try {
    return await request(`${BASE_URL}/todos/${todo.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !todo.completed })
    });
  } catch (error) {
    console.error("ToggleCompleted error:", error);
    throw error;
  }
}

export async function getList(type, userId, start = 0, limit = 10, parentResourceId = null) {
  try {
    let url;

    // בדיקה: האם אנחנו מחפשים תגובות של פוסט ספציפי?
    if (type === "comments" && parentResourceId) {
      // בונה נתיב כמו: http://localhost:3001/posts/5/comments
      url = `${BASE_URL}/posts/${parentResourceId}/comments`;
    } else {
      // נתיב רגיל כמו: http://localhost:3001/todos
      url = `${BASE_URL}/${type}`;
    }

    // הוספת ה-userId ל-Query String אם הוא קיים (למשל עבור todos או posts)
    if (userId) {
      url += `?userId=${userId}`;
    }

    console.log(`Fetching from URL: ${url}`);

    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch ${type}`);

    const data = await res.json();
    return data;
  } catch (error) {
    console.error(`Error fetching ${type}:`, error);
    return [];
  }
}
  

export async function getInnerList(to, from, Id, start = 0, limit = 10) {
  try {
    const res = await fetch(
      `${BASE_URL}/${to}?${encodeURIComponent(from)}=${encodeURIComponent(Id)}&_start=${start}&_limit=${limit}`
    );
    if (!res.ok) throw new Error("Failed to fetch photos");
    return await res.json();
  } catch (error) {
    console.error("Error fetching photos:", error);
    return [];
  }
}

export async function updateData(type, id, payload) {
  try {
    return await request(`${BASE_URL}/${type}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  } catch (error) {
    console.error("UpdateData error:", error);
    throw error;
  }
}

export async function deleteData(type, id) {
  try {
    let url;

    // בדיקה: האם זו תגובה?
    // לפי השרת שלך: router.delete("/comments/:commentId", ...)
    if (type === "comments") {
      url = `${BASE_URL}/posts/comments/${id}`; 
    } else {
      // נתיב רגיל כמו: /users/1 או /todos/1 או /posts/1
      url = `${BASE_URL}/${type}/${id}`;
    }

    console.log(`Deleting ${type} with id ${id} from URL: ${url}`);

    // שימוש ב-fetch (או ב-request אם הגדרת פונקציית עזר כזו)
    const res = await fetch(url, { method: "DELETE" });

    if (!res.ok) throw new Error(`Failed to delete ${type}`);

    return true;
  } catch (error) {
    console.error("DeleteData error:", error);
    throw error;
  }
}

export async function createData(type, payload) {
  try {
    return await request(`${BASE_URL}/${type}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  } catch (error) {
    console.error("CreateData error:", error);
    throw error;
  }
}

export async function searchOne(
  type,
  value,
  fields = [],
  extraParams = {},
) {
  try {
    let allResults = [];
    for (const field of fields) {
      const params = new URLSearchParams({
        ...extraParams
      });
      const res = await fetch(
        `${BASE_URL}/${type}?${params.toString()}`
      );
      if (!res.ok) continue;
      const data = await res.json();
      const filteredResults = data.filter(item => 
        item[field] && item[field].toString().toLowerCase().includes(value.toLowerCase())
      );
      allResults = allResults.concat(filteredResults);
    }
    const unique = Array.from(new Map(allResults.map(i => [i.id, i])).values());
    return unique;
  } catch (error) {
    console.error("SearchOne error:", error);
    return [];
  }
}
