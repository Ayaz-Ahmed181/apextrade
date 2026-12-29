function CreateTicket() {
	 return (
    <div className="container mt-5 mb-5">
      
      {/* Heading Section */}
      <div className="row p-5 pb-4 text-center">
        <h1 className="fs-2 text-dark fw-bold mb-3">
          ApexTrade Support Center
        </h1>
        <p className="lead text-muted mb-4">
          Welcome! Our dedicated support team is here to help you get the most out of your trading experience. To create a ticket, please select a relevant topic below or explore our quick links.
        </p>
      </div>

      {/* Quick Links Section */}
      <div className="row justify-content-center mb-5 text-center">
        <div className="col-md-8">
          <p className="fw-semibold text-secondary mb-3">Helpful Resources:</p>
          <div className="d-flex justify-content-center gap-4 flex-wrap">
            <a href="/faq" className="text-decoration-none">📖 Frequently Asked Questions</a>
            <a href="/guides" className="text-decoration-none">📚 Trading Guides</a>
            <a href="/api-docs" className="text-decoration-none">💻 API Documentation</a>
            <a href="/system-status" className="text-decoration-none">🟢 System Status</a>
          </div>
        </div>
      </div>

      {/* Ticket Topics Section */}
      <div className="row g-4 mb-5">
        <h2 className="fs-4 text-center text-dark mb-4">Select a Topic to Open a Ticket</h2>
        
        {/* Topic Card 1 */}
        <div className="col-md-3">
          <div className="card h-100 shadow-sm border-0 bg-light p-3 text-center" style={{ cursor: "pointer" }}>
            <div className="card-body">
              <h5 className="card-title text-primary">👤 Account & KYC</h5>
              <p className="card-text small text-muted">Verification, profile updates, and login issues.</p>
            </div>
          </div>
        </div>
        
        {/* Topic Card 2 */}
        <div className="col-md-3">
          <div className="card h-100 shadow-sm border-0 bg-light p-3 text-center" style={{ cursor: "pointer" }}>
            <div className="card-body">
              <h5 className="card-title text-primary">📈 Trading & Orders</h5>
              <p className="card-text small text-muted">Order execution, margins, and market data.</p>
            </div>
          </div>
        </div>
        
        {/* Topic Card 3 */}
        <div className="col-md-3">
          <div className="card h-100 shadow-sm border-0 bg-light p-3 text-center" style={{ cursor: "pointer" }}>
            <div className="card-body">
              <h5 className="card-title text-primary">💳 Funding</h5>
              <p className="card-text small text-muted">Deposits, withdrawals, and transaction history.</p>
            </div>
          </div>
        </div>
        
        {/* Topic Card 4 */}
        <div className="col-md-3">
          <div className="card h-100 shadow-sm border-0 bg-light p-3 text-center" style={{ cursor: "pointer" }}>
            <div className="card-body">
              <h5 className="card-title text-primary">⚙️ Technical Support</h5>
              <p className="card-text small text-muted">Platform bugs, API connectivity, and errors.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  ); 
}
export default CreateTicket;
