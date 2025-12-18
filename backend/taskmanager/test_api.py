import requests

# 1. Register a new user
register_url = "http://127.0.0.1:8000/api/auth/register/"
register_data = {
    "username": "prajakta",
    "email": "prajakta@example.com",
    "password": "123456"
}
r = requests.post(register_url, json=register_data)
print("Register Response:", r.json())

# 2. Login to get JWT token
login_url = "http://127.0.0.1:8000/api/auth/login/"
login_data = {
    "username": "prajakta",
    "password": "123456"
}
r = requests.post(login_url, json=login_data)
print("Login Response:", r.json())

access_token = r.json()["access"]

# 3. Create a task
task_url = "http://127.0.0.1:8000/api/tasks/"
headers = {"Authorization": f"Bearer {access_token}"}
task_data = {"title": "Finish Django Backend", "description": "Complete API"}
r = requests.post(task_url, headers=headers, json=task_data)
print("Create Task Response:", r.json())

# 4. List tasks
r = requests.get(task_url, headers=headers)
print("Task List:", r.json())

# 5. Update a task
update_url = task_url + "1/"  # task ID 1
update_data = {"status": "In Progress"}
r = requests.patch(update_url, headers=headers, json=update_data)
print("Update Task Response:", r.json())

# 6. Delete a task
r = requests.delete(update_url, headers=headers)
print("Delete Task Response:", r.status_code)
