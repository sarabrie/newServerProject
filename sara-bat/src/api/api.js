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
  console.log("API: toggleCompleted called for todo:", todo);
  try {
    return await request(`${BASE_URL}/todos/${todo.id}`, {
      method: "PUT",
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
    console.log("DATA:", data);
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

// api.js

export async function updateData(type, id, updatedBody) {
  try {
    // 1. שליפת המשתמש המחובר
    const savedUser = localStorage.getItem("currentUser");
    const user = savedUser ? JSON.parse(savedUser) : null;
    const currentUserId = user ? user.id : null;

    // 2. בניית ה-URL עם ה-userId (כדי שה-Controller יקבל אותו ב-req.query)
    const url = `${BASE_URL}/${type}/${id}?userId=${currentUserId}`;

    console.log(`מעדכן ${type} מזהה ${id} עבור משתמש ${currentUserId}`);

    const res = await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedBody),
    });

    if (!res.ok) {
      // כאן אנחנו מנסים לקבל את הודעת השגיאה המפורטת מהשרת
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.message || "Network response was not ok");
    }

    return await res.json();
  } catch (error) {
    console.error("UpdateData error:", error);
    throw error;
  }
}

// export async function deleteData(type, id) {
//   try {
//     // 1. שליפת המשתמש מה-localStorage
//     const savedUser = localStorage.getItem("currentUser");
//     if (!savedUser) {
//       throw new Error("User not found in localStorage. Please login again.");
//     }

//     // 2. המרה לאובייקט וקבלת ה-ID
//     const user = JSON.parse(savedUser);
//     const currentUserId = user.id;
//     console.log(`deleteData called with type: ${type}, id: ${id}, for userId: ${currentUserId}`);
//     let url;
//     // if (type === "comments") {
//     //   url = `${BASE_URL}/posts/comments/${id}`;
//     // } else {
//     //   url = `${BASE_URL}/${type}/${id}`;
//     // }
//     if (type === "comments") {
//       url = `${BASE_URL}/comments/${id}`;
//     } else {
//       url = `${BASE_URL}/${type}/${id}`;
//     }

//     // 3. הוספת ה-userId ל-URL כדי שהשרת יקבל אותו ב-req.query
//     //const urlWithAuth = `${url}?userId=${currentUserId}`;

//     console.log(`Attempting to delete with URL: ${urlWithAuth}`); // לוג לבדיקה
//     const res = await fetch(urlWithAuth, {
//       method: "DELETE",
//       headers: {
//         "Content-Type": "application/json"
//       }
//     });

//     console.log(`סטטוס תגובה מהשרת: ${res.status}`);

//     if (!res.ok) {
//       const errorData = await res.json();
//       throw new Error(errorData.message || `Failed to delete ${type}`);
//     }

//     return true;
//   } catch (error) {
//     console.error("שגיאה בפונקציית deleteData:", error.message);
//     throw error;
//   }
// }
export async function deleteData(type, id) {
  try {
    const savedUser = localStorage.getItem("currentUser");
    if (!savedUser) {
      throw new Error("User not found in localStorage. Please login again.");
    }

    const user = JSON.parse(savedUser);
    const currentUserId = user.id;

    console.log(`deleteData called with type: ${type}, id: ${id}, for userId: ${currentUserId}`);

    let url;

    if (type === "comments") {
      debugger
      url = `${BASE_URL}/posts/comments/${id}`;
    } else {
      url = `${BASE_URL}/${type}/${id}`;
    }

    console.log(`Attempting to delete with URL: ${url}`);

    const res = await fetch(url, {
      method: "DELETE",
      // headers: {
      //   "Content-Type": "application/json"
      // }
    });

    console.log(`סטטוס תגובה מהשרת: ${res.status}`);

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
    const savedUser = localStorage.getItem("currentUser");
    const user = savedUser ? JSON.parse(savedUser) : null;

    // בניית ה-URL בצורה חכמה
    let url = `${BASE_URL}/${type}`;

    // אם מדובר בתגובה, נבנה את הנתיב ההיררכי
    if (type === "comments" && newData.postId) {
      url = `${BASE_URL}/posts/${newData.postId}/comments`;
    }

    // נשלח רק מה שצריך (בלי userId אם זה קומנטס, או לפי הלוגיקה שלך)
    const bodyData = type === "comments"
      ? newData // לתגובה לא צריך userId ב-DB שלך
      : { ...newData, userId: user?.id };

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bodyData),
    });

    if (!res.ok) throw new Error("Network response was not ok");
    return await res.json();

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
    const actualFields = fields.filter(field => field !== "all");
    const { postId, ...restParams } = extraParams;
    const params = new URLSearchParams(restParams);

    let url;
    if (type === "comments" && postId) {
      const query = params.toString();
      url = `${BASE_URL}/posts/${postId}/comments${query ? `?${query}` : ""}`;
    } else {
      url = `${BASE_URL}/${type}${params.toString() ? `?${params.toString()}` : ""}`;
    }

    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch ${type}`);

    const data = await res.json();
    const allResults = data.filter(item =>
      actualFields.some(field =>
        item[field] && item[field].toString().toLowerCase().includes(value.toLowerCase())
      )
    );

    return allResults;
  } catch (error) {
    console.error("SearchOne error:", error);
    return [];
  }
}
