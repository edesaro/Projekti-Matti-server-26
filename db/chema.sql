DROP DATABASE IF EXISTS HealthDiary;
CREATE DATABASE HealthDiary;
USE HealthDiary;

CREATE TABLE Users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    user_level VARCHAR(10) DEFAULT 'regular'
);

CREATE TABLE DiaryEntries (
    entry_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    entry_date DATE NOT NULL,
    mood VARCHAR(50),
    weight DECIMAL(5,2),
    sleep_hours INT,
    notes TEXT,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

CREATE TABLE Medications (
    medication_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    dosage VARCHAR(50),
    frequency VARCHAR(50),
    start_date DATE,
    end_date DATE,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

CREATE TABLE Exercises (
    exercise_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    type VARCHAR(100) NOT NULL,
    duration INT NOT NULL,
    intensity VARCHAR(50),
    date DATE,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

INSERT INTO Users (username, password, email)
VALUES ('johndoe', 'hashed', 'john@example.com'),
       ('janedoe', 'hashed', 'jane@example.com');

INSERT INTO DiaryEntries (user_id, entry_date, mood, weight, sleep_hours, notes)
VALUES (1, '2024-01-10', 'Happy', 70.5, 8, 'Good day');

INSERT INTO Medications (user_id, name, dosage, frequency, start_date)
VALUES (1, 'Vitamin D', '1000 IU', 'Daily', '2024-01-01');

INSERT INTO Exercises (user_id, type, duration, intensity, date)
VALUES (1, 'Running', 30, 'High', '2024-01-10');

-- Example queries
SELECT * FROM Users;
UPDATE Users SET user_level = 'admin' WHERE user_id = 1;
DELETE FROM DiaryEntries WHERE entry_id = 1;
