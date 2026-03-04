-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Creato il: Mar 04, 2026 alle 15:32
-- Versione del server: 10.4.32-MariaDB
-- Versione PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `flight_bookings`
--

-- --------------------------------------------------------

--
-- Struttura della tabella `admins`
--

CREATE TABLE `admins` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `surname` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `last_login` timestamp NULL DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dump dei dati per la tabella `admins`
--

INSERT INTO `admins` (`id`, `name`, `surname`, `email`, `password`, `is_active`, `last_login`, `notes`, `created_at`, `updated_at`) VALUES
(1, 'Luca', 'Rossi', 'luca.rossi@example.com', '$2b$10$P./1u8NIfqqE2K2BHKA9Z.3i2GyI8Uf0c7yTqIOXOqnudZyoVH5mG', 1, '2026-02-19 21:27:57', 'Admin di test', '2026-02-09 22:47:18', '2026-02-19 21:27:57');

-- --------------------------------------------------------

--
-- Struttura della tabella `baggage`
--

CREATE TABLE `baggage` (
  `id` int(11) NOT NULL,
  `booking_id` int(11) NOT NULL,
  `flight_id` int(11) NOT NULL,
  `small` tinyint(4) DEFAULT 0,
  `medium` tinyint(4) DEFAULT 0,
  `large` tinyint(4) DEFAULT 0,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dump dei dati per la tabella `baggage`
--

INSERT INTO `baggage` (`id`, `booking_id`, `flight_id`, `small`, `medium`, `large`, `notes`, `created_at`, `updated_at`) VALUES
(1, 49, 104, 1, 1, 0, NULL, '2026-02-09 14:28:06', '2026-02-09 14:28:06'),
(2, 49, 104, 1, 0, 2, NULL, '2026-02-09 14:28:06', '2026-02-09 14:28:06'),
(6, 51, 119, 1, 1, 0, NULL, '2026-02-09 14:42:42', '2026-02-09 14:42:42'),
(7, 51, 119, 1, 2, 0, NULL, '2026-02-09 14:42:42', '2026-02-09 14:42:42'),
(8, 51, 119, 1, 0, 1, NULL, '2026-02-09 14:42:42', '2026-02-09 14:42:42'),
(9, 52, 83, 1, 1, 1, NULL, '2026-02-09 15:24:50', '2026-02-09 15:24:50'),
(10, 53, 161, 1, 0, 0, NULL, '2026-02-19 15:44:13', '2026-02-19 15:44:13'),
(11, 54, 61, 1, 0, 0, NULL, '2026-02-19 16:33:41', '2026-02-19 16:33:41'),
(12, 55, 145, 1, 0, 1, NULL, '2026-02-19 19:48:10', '2026-02-19 19:48:10');

-- --------------------------------------------------------

--
-- Struttura della tabella `bookings`
--

CREATE TABLE `bookings` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `flight_id` int(11) NOT NULL,
  `return_flight_id` int(11) DEFAULT NULL,
  `total_price` int(11) NOT NULL,
  `seats` int(11) DEFAULT 1,
  `booking_date` datetime NOT NULL DEFAULT current_timestamp(),
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dump dei dati per la tabella `bookings`
--

INSERT INTO `bookings` (`id`, `user_id`, `flight_id`, `return_flight_id`, `total_price`, `seats`, `booking_date`, `notes`, `created_at`, `updated_at`) VALUES
(44, 10, 165, NULL, 70, 1, '2026-02-09 13:37:27', NULL, '2026-02-09 12:37:27', '2026-02-09 12:37:27'),
(45, 10, 71, NULL, 76, 1, '2026-02-09 14:07:41', NULL, '2026-02-09 13:07:41', '2026-02-09 13:07:41'),
(49, 9, 104, NULL, 140, 2, '2026-02-09 15:28:06', NULL, '2026-02-09 14:28:06', '2026-02-09 14:28:06'),
(51, 9, 119, 121, 849, 3, '2026-02-09 15:42:42', NULL, '2026-02-09 14:42:42', '2026-02-09 14:42:42'),
(52, 9, 83, 64, 169, 1, '2026-02-09 16:24:50', NULL, '2026-02-09 15:24:50', '2026-02-09 15:24:50'),
(53, 9, 161, NULL, 83, 1, '2026-02-19 16:44:13', NULL, '2026-02-19 15:44:13', '2026-02-19 15:44:13'),
(54, 9, 61, NULL, 80, 1, '2026-02-19 17:33:41', NULL, '2026-02-19 16:33:41', '2026-02-19 16:33:41'),
(55, 9, 145, 146, 148, 1, '2026-02-19 20:48:10', NULL, '2026-02-19 19:48:10', '2026-02-19 19:48:10');

-- --------------------------------------------------------

--
-- Struttura della tabella `flights`
--

CREATE TABLE `flights` (
  `id` int(11) NOT NULL,
  `origin` varchar(50) NOT NULL,
  `destination` varchar(50) NOT NULL,
  `departure` datetime NOT NULL,
  `arrival` datetime NOT NULL,
  `price` decimal(6,2) NOT NULL,
  `available_seats` int(11) NOT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dump dei dati per la tabella `flights`
--

INSERT INTO `flights` (`id`, `origin`, `destination`, `departure`, `arrival`, `price`, `available_seats`, `notes`, `created_at`, `updated_at`) VALUES
(61, 'Roma', 'Milano', '2026-02-05 07:30:00', '2026-02-05 08:40:00', 79.99, 111, NULL, '2026-02-05 12:26:05', '2026-02-19 16:33:41'),
(62, 'Roma', 'Milano', '2026-02-05 12:00:00', '2026-02-05 13:10:00', 89.99, 104, NULL, '2026-02-05 12:26:05', '2026-02-06 10:31:49'),
(63, 'Roma', 'Milano', '2026-02-05 18:45:00', '2026-02-05 19:55:00', 99.99, 97, NULL, '2026-02-05 12:26:05', '2026-02-06 23:53:41'),
(64, 'Milano', 'Roma', '2026-02-10 09:00:00', '2026-02-10 10:10:00', 85.99, 110, NULL, '2026-02-05 12:26:05', '2026-02-07 00:18:08'),
(65, 'Milano', 'Roma', '2026-02-10 16:30:00', '2026-02-10 17:40:00', 95.99, 105, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(66, 'Roma', 'Torino', '2026-02-06 08:15:00', '2026-02-06 09:35:00', 89.50, 90, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(67, 'Roma', 'Torino', '2026-02-06 14:20:00', '2026-02-06 15:40:00', 92.00, 95, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(68, 'Torino', 'Roma', '2026-02-09 10:00:00', '2026-02-09 11:20:00', 88.00, 100, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(69, 'Roma', 'Napoli', '2026-02-07 06:50:00', '2026-02-07 07:40:00', 59.99, 130, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(70, 'Roma', 'Napoli', '2026-02-07 15:10:00', '2026-02-07 16:00:00', 69.99, 125, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(71, 'Napoli', 'Roma', '2026-02-11 11:00:00', '2026-02-11 11:50:00', 65.99, 119, NULL, '2026-02-05 12:26:05', '2026-02-09 13:07:41'),
(72, 'Milano', 'Palermo', '2026-02-08 07:00:00', '2026-02-08 08:50:00', 129.99, 150, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(73, 'Milano', 'Palermo', '2026-02-08 13:30:00', '2026-02-08 15:20:00', 139.99, 145, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(74, 'Palermo', 'Milano', '2026-02-15 09:00:00', '2026-02-15 10:50:00', 134.99, 140, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(75, 'Milano', 'Bari', '2026-02-09 08:40:00', '2026-02-09 10:00:00', 109.99, 120, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(76, 'Bari', 'Milano', '2026-02-13 17:30:00', '2026-02-13 18:50:00', 104.99, 110, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(77, 'Bologna', 'Cagliari', '2026-02-10 11:00:00', '2026-02-10 12:45:00', 119.99, 90, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(78, 'Cagliari', 'Bologna', '2026-02-17 14:30:00', '2026-02-17 16:15:00', 124.99, 85, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(79, 'Venezia', 'Catania', '2026-02-11 09:20:00', '2026-02-11 11:10:00', 149.99, 100, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(80, 'Catania', 'Venezia', '2026-02-18 18:00:00', '2026-02-18 19:50:00', 144.99, 95, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(81, 'Firenze', 'Brindisi', '2026-02-12 07:45:00', '2026-02-12 09:15:00', 99.99, 79, NULL, '2026-02-05 12:26:05', '2026-02-06 00:35:24'),
(82, 'Brindisi', 'Firenze', '2026-02-19 16:20:00', '2026-02-19 17:50:00', 104.99, 85, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(83, 'Roma', 'Milano', '2026-02-06 09:00:00', '2026-02-06 10:10:00', 82.99, 77, NULL, '2026-02-05 12:26:05', '2026-02-09 15:24:50'),
(84, 'Roma', 'Milano', '2026-02-07 13:00:00', '2026-02-07 14:10:00', 88.99, 115, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(85, 'Roma', 'Milano', '2026-02-08 19:00:00', '2026-02-08 20:10:00', 98.99, 110, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(86, 'Milano', 'Roma', '2026-02-11 08:00:00', '2026-02-11 09:10:00', 84.99, 120, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(87, 'Milano', 'Roma', '2026-02-12 14:00:00', '2026-02-12 15:10:00', 94.99, 110, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(88, 'Milano', 'Roma', '2026-02-13 20:00:00', '2026-02-13 21:10:00', 99.99, 105, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(89, 'Napoli', 'Milano', '2026-02-14 06:30:00', '2026-02-14 08:00:00', 109.99, 120, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(90, 'Napoli', 'Torino', '2026-02-15 09:45:00', '2026-02-15 11:15:00', 119.99, 100, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(91, 'Torino', 'Napoli', '2026-02-20 17:00:00', '2026-02-20 18:30:00', 124.99, 95, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(92, 'Bari', 'Roma', '2026-02-16 10:00:00', '2026-02-16 11:15:00', 89.99, 110, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(93, 'Roma', 'Bari', '2026-02-16 18:00:00', '2026-02-16 19:15:00', 92.99, 105, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(94, 'Catania', 'Roma', '2026-02-17 07:00:00', '2026-02-17 08:30:00', 119.99, 130, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(95, 'Roma', 'Catania', '2026-02-17 16:00:00', '2026-02-17 17:30:00', 124.99, 125, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(96, 'Palermo', 'Napoli', '2026-02-18 12:00:00', '2026-02-18 13:20:00', 99.99, 100, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(97, 'Napoli', 'Palermo', '2026-02-18 19:00:00', '2026-02-18 20:20:00', 104.99, 95, NULL, '2026-02-05 12:26:05', '2026-02-05 12:26:05'),
(98, 'Roma', 'Milano', '2026-02-14 06:30:00', '2026-02-14 07:40:00', 74.99, 130, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(99, 'Roma', 'Milano', '2026-02-14 11:30:00', '2026-02-14 12:40:00', 84.99, 120, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(100, 'Roma', 'Milano', '2026-02-14 17:30:00', '2026-02-14 18:40:00', 94.99, 110, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(101, 'Milano', 'Roma', '2026-02-18 08:00:00', '2026-02-18 09:10:00', 79.99, 125, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(102, 'Milano', 'Roma', '2026-02-18 14:30:00', '2026-02-18 15:40:00', 89.99, 115, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(103, 'Milano', 'Roma', '2026-02-18 20:30:00', '2026-02-18 21:40:00', 99.99, 105, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(104, 'Roma', 'Bologna', '2026-02-15 07:20:00', '2026-02-15 08:30:00', 69.99, 138, NULL, '2026-02-05 12:27:34', '2026-02-09 14:28:06'),
(105, 'Roma', 'Bologna', '2026-02-15 13:10:00', '2026-02-15 14:20:00', 74.99, 135, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(106, 'Bologna', 'Roma', '2026-02-19 09:00:00', '2026-02-19 10:10:00', 72.99, 130, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(107, 'Roma', 'Genova', '2026-02-16 08:45:00', '2026-02-16 10:00:00', 79.99, 120, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(108, 'Roma', 'Genova', '2026-02-16 16:00:00', '2026-02-16 17:15:00', 84.99, 115, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(109, 'Genova', 'Roma', '2026-02-20 18:30:00', '2026-02-20 19:45:00', 82.99, 110, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(110, 'Milano', 'Cagliari', '2026-02-17 07:00:00', '2026-02-17 08:45:00', 139.99, 100, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(111, 'Milano', 'Cagliari', '2026-02-17 15:00:00', '2026-02-17 16:45:00', 144.99, 95, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(112, 'Cagliari', 'Milano', '2026-02-21 10:30:00', '2026-02-21 12:15:00', 142.99, 90, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(113, 'Milano', 'Catania', '2026-02-18 06:00:00', '2026-02-18 07:50:00', 149.99, 110, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(114, 'Milano', 'Catania', '2026-02-18 12:30:00', '2026-02-18 14:20:00', 154.99, 105, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(115, 'Catania', 'Milano', '2026-02-22 17:30:00', '2026-02-22 19:20:00', 152.99, 100, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(116, 'Napoli', 'Torino', '2026-02-19 07:15:00', '2026-02-19 08:45:00', 119.99, 115, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(117, 'Napoli', 'Torino', '2026-02-19 15:30:00', '2026-02-19 17:00:00', 124.99, 110, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(118, 'Torino', 'Napoli', '2026-02-23 18:00:00', '2026-02-23 19:30:00', 122.99, 105, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(119, 'Firenze', 'Palermo', '2026-02-20 09:00:00', '2026-02-20 10:50:00', 139.99, 92, NULL, '2026-02-05 12:27:34', '2026-02-09 14:42:42'),
(120, 'Firenze', 'Palermo', '2026-02-20 18:00:00', '2026-02-20 19:50:00', 144.99, 90, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(121, 'Palermo', 'Firenze', '2026-02-24 11:30:00', '2026-02-24 13:20:00', 142.99, 88, NULL, '2026-02-05 12:27:34', '2026-02-09 14:40:50'),
(122, 'Bologna', 'Bari', '2026-02-21 08:30:00', '2026-02-21 09:50:00', 99.99, 120, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(123, 'Bologna', 'Bari', '2026-02-21 14:45:00', '2026-02-21 16:05:00', 104.99, 115, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(124, 'Bari', 'Bologna', '2026-02-25 17:00:00', '2026-02-25 18:20:00', 102.99, 110, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(125, 'Venezia', 'Roma', '2026-02-22 07:40:00', '2026-02-22 08:55:00', 89.99, 130, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(126, 'Venezia', 'Roma', '2026-02-22 16:10:00', '2026-02-22 17:25:00', 94.99, 125, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(127, 'Roma', 'Venezia', '2026-02-26 19:00:00', '2026-02-26 20:15:00', 92.99, 120, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(128, 'Catania', 'Napoli', '2026-02-23 06:50:00', '2026-02-23 08:00:00', 109.99, 140, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(129, 'Catania', 'Napoli', '2026-02-23 15:20:00', '2026-02-23 16:30:00', 114.99, 135, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(130, 'Napoli', 'Catania', '2026-02-27 18:40:00', '2026-02-27 19:50:00', 112.99, 130, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(131, 'Roma', 'Trieste', '2026-02-24 10:00:00', '2026-02-24 11:30:00', 99.99, 100, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(132, 'Trieste', 'Roma', '2026-02-28 17:00:00', '2026-02-28 18:30:00', 102.99, 95, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(133, 'Milano', 'Pescara', '2026-02-25 09:30:00', '2026-02-25 10:50:00', 89.99, 110, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(134, 'Pescara', 'Milano', '2026-02-28 16:00:00', '2026-02-28 17:20:00', 92.99, 105, NULL, '2026-02-05 12:27:34', '2026-02-05 12:27:34'),
(135, 'Roma', 'Torino', '2026-02-26 06:30:00', '2026-02-26 07:50:00', 89.99, 130, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(136, 'Roma', 'Torino', '2026-02-26 14:30:00', '2026-02-26 15:50:00', 94.99, 125, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(137, 'Torino', 'Roma', '2026-03-02 08:00:00', '2026-03-02 09:20:00', 92.99, 120, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(138, 'Milano', 'Napoli', '2026-02-27 07:00:00', '2026-02-27 08:30:00', 119.99, 110, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(139, 'Milano', 'Napoli', '2026-02-27 16:00:00', '2026-02-27 17:30:00', 124.99, 105, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(140, 'Napoli', 'Milano', '2026-03-03 10:30:00', '2026-03-03 12:00:00', 122.99, 100, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(141, 'Roma', 'Bari', '2026-02-28 06:50:00', '2026-02-28 08:05:00', 79.99, 120, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(142, 'Roma', 'Bari', '2026-02-28 14:10:00', '2026-02-28 15:25:00', 84.99, 115, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(143, 'Bari', 'Roma', '2026-03-04 17:20:00', '2026-03-04 18:35:00', 82.99, 110, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(144, 'Firenze', 'Milano', '2026-03-01 07:20:00', '2026-03-01 08:40:00', 69.99, 127, NULL, '2026-02-05 12:29:09', '2026-02-06 00:48:09'),
(145, 'Firenze', 'Milano', '2026-03-01 15:30:00', '2026-03-01 16:50:00', 74.99, 124, NULL, '2026-02-05 12:29:09', '2026-02-19 19:48:10'),
(146, 'Milano', 'Firenze', '2026-03-05 09:30:00', '2026-03-05 10:50:00', 72.99, 120, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(147, 'Genova', 'Napoli', '2026-03-02 06:40:00', '2026-03-02 08:10:00', 109.99, 115, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(148, 'Genova', 'Napoli', '2026-03-02 15:50:00', '2026-03-02 17:20:00', 114.99, 110, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(149, 'Napoli', 'Genova', '2026-03-06 10:00:00', '2026-03-06 11:30:00', 112.99, 105, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(150, 'Palermo', 'Roma', '2026-03-03 07:00:00', '2026-03-03 08:50:00', 129.99, 100, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(151, 'Palermo', 'Roma', '2026-03-03 16:10:00', '2026-03-03 18:00:00', 134.99, 95, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(152, 'Roma', 'Palermo', '2026-03-07 11:30:00', '2026-03-07 13:20:00', 132.99, 90, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(153, 'Cagliari', 'Milano', '2026-03-04 06:50:00', '2026-03-04 08:35:00', 139.99, 100, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(154, 'Cagliari', 'Milano', '2026-03-04 14:10:00', '2026-03-04 15:55:00', 144.99, 95, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(155, 'Milano', 'Cagliari', '2026-03-08 10:30:00', '2026-03-08 12:15:00', 142.99, 90, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(156, 'Venezia', 'Torino', '2026-03-05 07:20:00', '2026-03-05 08:50:00', 99.99, 120, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(157, 'Venezia', 'Torino', '2026-03-05 15:30:00', '2026-03-05 17:00:00', 104.99, 115, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(158, 'Torino', 'Venezia', '2026-03-09 09:30:00', '2026-03-09 11:00:00', 102.99, 110, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(159, 'Napoli', 'Bari', '2026-03-06 06:40:00', '2026-03-06 07:50:00', 79.99, 130, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(160, 'Napoli', 'Bari', '2026-03-06 15:50:00', '2026-03-06 17:00:00', 84.99, 125, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(161, 'Bari', 'Napoli', '2026-03-10 10:00:00', '2026-03-10 11:10:00', 82.99, 119, NULL, '2026-02-05 12:29:09', '2026-02-19 15:44:13'),
(162, 'Catania', 'Roma', '2026-03-07 07:00:00', '2026-03-07 08:50:00', 139.99, 100, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(163, 'Catania', 'Roma', '2026-03-07 16:10:00', '2026-03-07 18:00:00', 144.99, 95, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(164, 'Roma', 'Catania', '2026-03-11 11:30:00', '2026-03-11 13:20:00', 142.99, 90, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(165, 'Roma', 'Pescara', '2026-03-08 06:30:00', '2026-03-08 07:50:00', 69.99, 129, NULL, '2026-02-05 12:29:09', '2026-02-09 12:37:27'),
(166, 'Roma', 'Pescara', '2026-03-08 14:30:00', '2026-03-08 15:50:00', 74.99, 125, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(167, 'Pescara', 'Roma', '2026-03-12 08:00:00', '2026-03-12 09:20:00', 72.99, 120, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(168, 'Firenze', 'Napoli', '2026-03-09 07:20:00', '2026-03-09 08:50:00', 89.99, 115, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(169, 'Firenze', 'Napoli', '2026-03-09 15:30:00', '2026-03-09 17:00:00', 94.99, 110, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(170, 'Napoli', 'Firenze', '2026-03-13 09:30:00', '2026-03-13 11:00:00', 92.99, 105, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(171, 'Trieste', 'Bari', '2026-03-10 09:00:00', '2026-03-10 10:30:00', 99.99, 100, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(172, 'Bari', 'Trieste', '2026-03-14 17:00:00', '2026-03-14 18:30:00', 102.99, 95, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(173, 'Genova', 'Catania', '2026-03-11 09:30:00', '2026-03-11 11:20:00', 149.99, 110, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(174, 'Catania', 'Genova', '2026-03-15 16:00:00', '2026-03-15 17:50:00', 152.99, 105, NULL, '2026-02-05 12:29:09', '2026-02-05 12:29:09'),
(175, 'Bologna', 'Venezia', '2026-02-12 12:49:00', '2026-02-12 13:49:00', 60.00, 120, NULL, '2026-02-12 11:55:49', '2026-02-12 11:55:49'),
(176, 'Bologna', 'Venezia', '2026-04-30 12:29:00', '2026-04-30 13:29:00', 56.00, 145, NULL, '2026-02-13 11:29:51', '2026-02-13 11:29:51'),
(177, 'Verona', 'Palermo', '2026-04-30 16:30:00', '2026-04-30 17:45:00', 65.00, 134, NULL, '2026-02-13 11:30:44', '2026-02-13 11:30:44'),
(178, 'Verona', 'Venezia', '2026-04-29 13:30:00', '2026-04-29 13:00:00', 34.00, 78, NULL, '2026-02-13 11:31:36', '2026-02-13 11:31:36'),
(179, 'Bologna', 'Firenze', '2026-04-30 13:00:00', '2026-04-30 13:30:00', 44.00, 145, NULL, '2026-02-13 12:01:19', '2026-02-13 12:01:19'),
(180, 'Bologna', 'Palermo', '2026-04-22 21:50:00', '2026-04-22 23:20:00', 56.00, 134, NULL, '2026-02-19 19:50:41', '2026-02-19 19:50:41');

-- --------------------------------------------------------

--
-- Struttura della tabella `passengers`
--

CREATE TABLE `passengers` (
  `id` int(11) NOT NULL,
  `booking_id` int(11) NOT NULL,
  `first_name` varchar(255) NOT NULL,
  `last_name` varchar(255) NOT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dump dei dati per la tabella `passengers`
--

INSERT INTO `passengers` (`id`, `booking_id`, `first_name`, `last_name`, `notes`, `created_at`, `updated_at`) VALUES
(1, 49, 'dfbe', 'ryenmuyr,', NULL, '2026-02-09 14:28:06', '2026-02-09 14:28:06'),
(2, 49, 'yumrtumm', 'tmrmntm', NULL, '2026-02-09 14:28:06', '2026-02-09 14:28:06'),
(6, 51, 'jykmyi', 'yikoilki', NULL, '2026-02-09 14:42:42', '2026-02-09 14:42:42'),
(7, 51, 'rutk', 'jutkytj', NULL, '2026-02-09 14:42:42', '2026-02-09 14:42:42'),
(8, 51, 'htrjk7', 'htyjrdj644', NULL, '2026-02-09 14:42:42', '2026-02-09 14:42:42'),
(9, 52, 'gfjt ', 'tfcircco', NULL, '2026-02-09 15:24:50', '2026-02-09 15:24:50'),
(10, 53, 'rdhd', 'dxrjxt', NULL, '2026-02-19 15:44:13', '2026-02-19 15:44:13'),
(11, 54, 'jkvo', 'jkbviovuo', NULL, '2026-02-19 16:33:41', '2026-02-19 16:33:41'),
(12, 55, 'fevetb', 'trbbyrnr', NULL, '2026-02-19 19:48:10', '2026-02-19 19:48:10');

-- --------------------------------------------------------

--
-- Struttura della tabella `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(255) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dump dei dati per la tabella `users`
--

INSERT INTO `users` (`id`, `username`, `email`, `password_hash`, `notes`, `created_at`, `updated_at`) VALUES
(5, 'barbagianni', 'barba.gianni007@email.com', '$2b$10$cI4KyZbA.xv83SEwngHLaOKfS.s9ERM592y.4UXkphyaM9rrGeQxq', NULL, '2026-02-04 17:39:08', '2026-02-04 17:39:08'),
(6, 'pincopallino', 'pinco.pallino56@email.com', '$2b$10$ca95RKDjC/FGXCWbWQEdFeQSyXiz5HAuliQTvayBGs699xLltJXaW', NULL, '2026-02-05 12:30:57', '2026-02-05 12:30:57'),
(7, 'ciao', 'ciao.amico@email.com', '$2b$10$kBSGjgokfxTWSIh8noKs2.qswl6HDgufUvpeXYHMiNPJsislPGraq', NULL, '2026-02-05 14:32:33', '2026-02-05 14:32:33'),
(9, 'ciccio', 'ciccio.gamer89@email.com', '$2b$10$mVKjXMsIrjR4YejxJIjAue31wa8v8eDSukv.fR2dupk8iLW1yl6BK', NULL, '2026-02-06 10:10:47', '2026-02-06 10:10:47'),
(10, 'rorro', 'rorro.suss@email.com', '$2b$10$i6gciI3lCdmMXEtudgpou.ZOnZwM5EE/CYzoRJf/z9n6nxz/Kl.eW', NULL, '2026-02-06 23:55:18', '2026-02-06 23:55:18');

--
-- Indici per le tabelle scaricate
--

--
-- Indici per le tabelle `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`id`);

--
-- Indici per le tabelle `baggage`
--
ALTER TABLE `baggage`
  ADD PRIMARY KEY (`id`),
  ADD KEY `booking_id` (`booking_id`),
  ADD KEY `flight_id` (`flight_id`);

--
-- Indici per le tabelle `bookings`
--
ALTER TABLE `bookings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_ibfk_1` (`user_id`),
  ADD KEY `flight_ibfk_1` (`flight_id`),
  ADD KEY `fk_return_flight` (`return_flight_id`);

--
-- Indici per le tabelle `flights`
--
ALTER TABLE `flights`
  ADD PRIMARY KEY (`id`);

--
-- Indici per le tabelle `passengers`
--
ALTER TABLE `passengers`
  ADD PRIMARY KEY (`id`),
  ADD KEY `booking_id` (`booking_id`);

--
-- Indici per le tabelle `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT per le tabelle scaricate
--

--
-- AUTO_INCREMENT per la tabella `admins`
--
ALTER TABLE `admins`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT per la tabella `baggage`
--
ALTER TABLE `baggage`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT per la tabella `bookings`
--
ALTER TABLE `bookings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=56;

--
-- AUTO_INCREMENT per la tabella `flights`
--
ALTER TABLE `flights`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=181;

--
-- AUTO_INCREMENT per la tabella `passengers`
--
ALTER TABLE `passengers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT per la tabella `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- Limiti per le tabelle scaricate
--

--
-- Limiti per la tabella `baggage`
--
ALTER TABLE `baggage`
  ADD CONSTRAINT `baggage_ibfk_1` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `baggage_ibfk_2` FOREIGN KEY (`flight_id`) REFERENCES `flights` (`id`) ON DELETE CASCADE;

--
-- Limiti per la tabella `bookings`
--
ALTER TABLE `bookings`
  ADD CONSTRAINT `fk_return_flight` FOREIGN KEY (`return_flight_id`) REFERENCES `flights` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `flight_ibfk_1` FOREIGN KEY (`flight_id`) REFERENCES `flights` (`id`),
  ADD CONSTRAINT `user_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Limiti per la tabella `passengers`
--
ALTER TABLE `passengers`
  ADD CONSTRAINT `passengers_ibfk_1` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
