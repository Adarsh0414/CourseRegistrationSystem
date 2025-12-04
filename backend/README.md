# CRMS Backend

This directory contains the backend code for the Course Registration Management System, built with Python and FastAPI.

## Setup and Running the Application

### 1. Prerequisites
- Python 3.8+
- `pip` for package installation

### 2. Installation
1.  **Navigate to the `backend` directory:**
    ```bash
    cd CourseRegistrationSystem/backend
    ```

2.  **Create a virtual environment:**
    It's highly recommended to use a virtual environment to manage project dependencies.
    ```bash
    python -m venv venv
    ```

3.  **Activate the virtual environment:**
    -   On Windows:
        ```bash
        .\venv\Scripts\activate
        ```
    -   On macOS/Linux:
        ```bash
        source venv/bin/activate
        ```

4.  **Install the required packages:**
    ```bash
    pip install -r requirements.txt
    ```

### 3. Running the Server
1.  **Make sure you are in the `backend` directory** with the virtual environment activated.

2.  **Start the FastAPI server using Uvicorn:**
    The application entry point is inside the `app` directory, so you need to point uvicorn to it.
    ```bash
    uvicorn app.main:app --reload
    ```
    -   `app.main:app` tells uvicorn to look for the `app` object in the `main.py` file inside the `app` directory.
    -   `--reload` makes the server restart automatically after you make code changes.

3.  **Access the API:**
    Once the server is running, you can access the API documentation at:
    [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

    This will open the interactive Swagger UI, where you can see all the available endpoints and test them directly.
