CREATE DATABASE IF NOT EXISTS crime_investigation_db;
USE crime_investigation_db;

CREATE TABLE victim (
    victim_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    age INT,
    gender VARCHAR(20),
    phone VARCHAR(15)
);

CREATE TABLE offender (
    offender_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    age INT,
    gender VARCHAR(20),
    criminal_status VARCHAR(50)
);

CREATE TABLE police_station (
    station_id INT PRIMARY KEY AUTO_INCREMENT,
    station_name VARCHAR(100),
    district VARCHAR(100),
    phone VARCHAR(15)
);

CREATE TABLE location (
    location_id INT PRIMARY KEY AUTO_INCREMENT,
    address VARCHAR(200),
    city VARCHAR(100),
    district VARCHAR(100),
    latitude VARCHAR(20),
    longitude VARCHAR(20)
);

CREATE TABLE crime (
    crime_id INT PRIMARY KEY AUTO_INCREMENT,
    crime_type VARCHAR(100),
    crime_date DATE,
    crime_time TIME,
    status VARCHAR(50),
    victim_id INT,
    offender_id INT,
    police_station_id INT,
    location_id INT,
    FOREIGN KEY (victim_id) REFERENCES victim(victim_id),
    FOREIGN KEY (offender_id) REFERENCES offender(offender_id),
    FOREIGN KEY (police_station_id) REFERENCES police_station(station_id),
    FOREIGN KEY (location_id) REFERENCES location(location_id)
);

CREATE TABLE evidence (
    evidence_id INT PRIMARY KEY AUTO_INCREMENT,
    crime_id INT,
    evidence_type VARCHAR(100),
    description VARCHAR(200),
    collected_date DATE,
    FOREIGN KEY (crime_id) REFERENCES crime(crime_id)
);

CREATE TABLE vehicle (
    vehicle_id INT PRIMARY KEY AUTO_INCREMENT,
    plate_number VARCHAR(20),
    model VARCHAR(100),
    color VARCHAR(50),
    owner_name VARCHAR(100)
);

CREATE TABLE phone (
    phone_id INT PRIMARY KEY AUTO_INCREMENT,
    phone_number VARCHAR(15),
    owner_name VARCHAR(100),
    imei VARCHAR(20)
);

CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(100) UNIQUE,
    password_hash VARCHAR(200),
    role VARCHAR(50)
);

INSERT INTO users (username, password_hash, role) VALUES 
('admin', '$2b$12$LJ3m4ys3Lz0Qf5J5Q5Q5QeQ5Q5Q5Q5Q5Q5Q5Q5Q5Q5Q5Q5Q5Q', 'admin');
