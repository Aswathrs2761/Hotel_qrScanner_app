import React from 'react';
import "./Live_Orders.css"

const Live_Orders = () => {
    return (
        <div>
             <div className="live-orders-header">
      <div className="left-section">
        <h1>Live Orders</h1>
        <p>Manage and track orders in real-time</p>
      </div>

      <div className="right-section">
        <span>1 new orders</span>
      </div>
    </div>
 <div className="orders-wrapper">

      {/* ----------- CARD 1 (Received) ----------- */}
      <div className="order-card">
        <div className="order-card-top">
          <div className="order-card-left">
            <h2>Table 5</h2>
            <span className="order-id">ORD-001</span>
          </div>

          <div className="order-status">received</div>
        </div>

        <p className="order-time">10:30 AM</p>

        <div className="order-items">
          <div className="order-item">
            <div>
              2x Margherita Pizza
              <div className="extra">+ Extra Cheese</div>
            </div>
            <span>₹450</span>
          </div>

          <div className="order-item">
            <span>1x Garlic Bread</span>
            <span>₹120</span>
          </div>
        </div>

        <div className="order-total">
          <strong>Total:</strong>
          <span>₹1020</span>
        </div>

        <div className="order-actions">
          <button>Accept</button>
          <button>Reject</button>
        </div>
      </div>


      {/* ----------- CARD 2 (Preparing) ----------- */}
      <div className="order-card">
        <div className="order-card-top">
          <div className="order-card-left">
            <h2>Table 3</h2>
            <span className="order-id">ORD-002</span>
          </div>

          <div className="order-status">preparing</div>
        </div>

        <p className="order-time">10:25 AM</p>

        <div className="order-items">
          <div className="order-item">
            <span>1x Chicken Burger</span>
            <span>₹280</span>
          </div>
          <div className="order-item">
            <span>2x French Fries</span>
            <span>₹100</span>
          </div>
        </div>

        <div className="order-total">
          <strong>Total:</strong>
          <span>₹480</span>
        </div>

        <div className="order-actions">
          <button>Mark Ready</button>
        </div>
      </div>


      {/* ----------- CARD 3 (Ready) ----------- */}
      <div className="order-card">
        <div className="order-card-top">
          <div className="order-card-left">
            <h2>Table 8</h2>
            <span className="order-id">ORD-003</span>
          </div>

        <div className="order-status">ready</div>
        </div>

        <p className="order-time">10:20 AM</p>

        <div className="order-items">
          <div className="order-item">
            <span>1x Caesar Salad</span>
            <span>₹350</span>
          </div>
          <div className="order-item">
            <span>2x Iced Tea</span>
            <span>₹80</span>
          </div>
        </div>

        <div className="order-total">
          <strong>Total:</strong>
          <span>₹510</span>
        </div>

        <div className="order-actions">
          <button>Mark Served</button>
        </div>
      </div>

    </div>


        </div>
        
    );
};

export default Live_Orders;