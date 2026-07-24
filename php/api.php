<?php
/**
 * REST API Endpoint Handler for Artists Farm Resort & Kitchen Management
 */

require_once __DIR__ . '/config.php';

$request_method = $_SERVER['REQUEST_METHOD'];
$action = isset($_GET['action']) ? $_GET['action'] : '';

switch ($action) {
    // --- GUESTS ---
    case 'get_guests':
        $stmt = $pdo->query("SELECT * FROM guests ORDER BY check_in DESC");
        echo json_encode(['status' => 'success', 'data' => $stmt->fetchAll()]);
        break;

    case 'add_guest':
        if ($request_method === 'POST') {
            $input = json_decode(file_get_contents('php://input'), true);
            $id = 'GST-' . time();
            $stmt = $pdo->prepare("INSERT INTO guests (id, name, contact, id_proof, room_type, room_number, check_in, total_guests, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Active Resident')");
            $stmt->execute([
                $id,
                $input['name'],
                $input['contact'],
                $input['id_proof'],
                $input['room_type'],
                $input['room_number'],
                $input['check_in'] ?? date('Y-m-d H:i:s'),
                $input['total_guests'] ?? 1
            ]);
            echo json_encode(['status' => 'success', 'id' => $id, 'message' => 'Guest checked in successfully']);
        }
        break;

    case 'checkout_guest':
        if ($request_method === 'POST') {
            $input = json_decode(file_get_contents('php://input'), true);
            $stmt = $pdo->prepare("UPDATE guests SET status = 'Checked-Out', check_out = ? WHERE id = ?");
            $stmt->execute([date('Y-m-d H:i:s'), $input['id']]);
            echo json_encode(['status' => 'success', 'message' => 'Guest checked out successfully']);
        }
        break;

    // --- KITCHEN ORDERS ---
    case 'get_orders':
        $stmt = $pdo->query("SELECT * FROM kitchen_orders ORDER BY order_time DESC");
        $orders = $stmt->fetchAll();
        foreach ($orders as &$order) {
            $order['items'] = json_decode($order['items_json']);
            unset($order['items_json']);
        }
        echo json_encode(['status' => 'success', 'data' => $orders]);
        break;

    case 'create_order':
        if ($request_method === 'POST') {
            $input = json_decode(file_get_contents('php://input'), true);
            $id = 'KOT-' . time();
            $stmt = $pdo->prepare("INSERT INTO kitchen_orders (id, guest_id, room_number, items_json, total_amount, status, order_time, special_notes) VALUES (?, ?, ?, ?, ?, 'Received', ?, ?)");
            $stmt->execute([
                $id,
                $input['guest_id'] ?? null,
                $input['room_number'],
                json_encode($input['items']),
                $input['total_amount'],
                date('Y-m-d H:i:s'),
                $input['special_notes'] ?? ''
            ]);
            echo json_encode(['status' => 'success', 'id' => $id, 'message' => 'Kitchen ticket created']);
        }
        break;

    case 'update_order_status':
        if ($request_method === 'POST') {
            $input = json_decode(file_get_contents('php://input'), true);
            $stmt = $pdo->prepare("UPDATE kitchen_orders SET status = ? WHERE id = ?");
            $stmt->execute([$input['status'], $input['id']]);
            echo json_encode(['status' => 'success', 'message' => 'Order status updated']);
        }
        break;

    // --- PETTY CASH ---
    case 'get_petty_cash':
        $stmt = $pdo->query("SELECT * FROM petty_cash ORDER BY date DESC");
        echo json_encode(['status' => 'success', 'data' => $stmt->fetchAll()]);
        break;

    case 'add_petty_cash':
        if ($request_method === 'POST') {
            $input = json_decode(file_get_contents('php://input'), true);
            $id = 'OUT-' . time();
            $stmt = $pdo->prepare("INSERT INTO petty_cash (id, date, category, amount, description, vendor_name, approved_by) VALUES (?, ?, ?, ?, ?, ?, ?)");
            $stmt->execute([
                $id,
                $input['date'],
                $input['category'],
                $input['amount'],
                $input['description'],
                $input['vendor_name'],
                $input['approved_by']
            ]);
            echo json_encode(['status' => 'success', 'id' => $id, 'message' => 'Outflow expense logged']);
        }
        break;

    // --- AUDIT LOGS ---
    case 'get_audit_logs':
        $stmt = $pdo->query("SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 100");
        echo json_encode(['status' => 'success', 'data' => $stmt->fetchAll()]);
        break;

    case 'add_audit_log':
        if ($request_method === 'POST') {
            $input = json_decode(file_get_contents('php://input'), true);
            $id = 'LOG-' . time();
            $stmt = $pdo->prepare("INSERT INTO audit_logs (id, timestamp, user, action) VALUES (?, ?, ?, ?)");
            $stmt->execute([
                $id,
                $input['timestamp'] ?? date('Y-m-d H:i:s'),
                $input['user'],
                $input['action']
            ]);
            echo json_encode(['status' => 'success', 'message' => 'Audit logged']);
        }
        break;

    default:
        echo json_encode([
            'status' => 'online',
            'system' => 'Artists Farm Resort & Kitchen Management API',
            'version' => '1.0.0',
            'server_time' => date('Y-m-d H:i:s')
        ]);
        break;
}
