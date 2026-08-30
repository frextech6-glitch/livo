# Requirements Document: Sustainable Revenue Model

## Introduction

This document outlines the requirements for a sustainable revenue model for the live streaming platform. The current system operates at a loss due to payment gateway fees, app store commissions, infrastructure costs, and withdrawal fees, while hosts receive 100% of gift values. This model introduces platform commissions, differential pricing strategies, and host performance tiers to achieve profitability while remaining competitive with industry standards (TikTok 50%, Twitch 50%, YouTube 30%).

## Glossary

- **Platform**: The live streaming application system
- **Host**: A user who creates and broadcasts live streams
- **Viewer**: A user who watches live streams and sends gifts
- **Coin**: Virtual currency purchased by viewers to send gifts
- **Diamond**: Virtual currency earned by hosts from received gifts
- **Gift**: Virtual item sent by viewers to hosts during streams
- **Agent**: Third-party entity that manages hosts and earns commission
- **GMV** (Gross Merchandise Value): Total transaction value of all gifts sent
- **Platform_Commission**: Percentage deducted from diamond value before crediting to host
- **Payment_Gateway**: External service processing coin purchases (Stripe, PayPal, Mada, stc pay)
- **App_Store**: Apple App Store or Google Play Store (30% commission)
- **Web_Purchase**: Coin purchase made through web interface (3% payment fee)
- **Withdrawal_Fee**: Fee charged when hosts convert diamonds to real currency
- **Conversion_Rate**: Exchange rate between diamonds and USD (currently 100 diamonds = $1)
- **Host_Tier**: Performance-based classification determining commission rate
- **Bonus_Rate**: Additional coins awarded for web purchases to incentivize lower-fee channel
- **Infrastructure_Cost**: Expenses for CDN, servers, database, and streaming services

## Requirements

### Requirement 1: Platform Commission System

**User Story:** As a platform operator, I want to implement a commission system on gift transactions, so that the platform can cover operational costs and generate sustainable profit.

#### Acceptance Criteria

1. WHEN a viewer sends a gift to a host, THE Platform SHALL calculate the diamond value after deducting the platform commission
2. THE Platform SHALL support configurable commission rates between 0% and 70%
3. THE Platform SHALL apply the commission rate to the diamond value before crediting the host
4. THE Platform SHALL record the platform commission amount in the transaction metadata
5. THE Platform SHALL credit the net diamond amount (after commission) to the host's wallet
6. THE Platform SHALL maintain a separate platform revenue tracking system for commission earnings
7. WHEN calculating agent commission, THE Platform SHALL apply agent commission to the host's net earnings (after platform commission)
8. THE Platform SHALL ensure the total deductions (platform commission + agent commission) do not exceed 80% of the original diamond value

### Requirement 2: Default Platform Commission Rate

**User Story:** As a platform operator, I want to set an industry-competitive default commission rate, so that the platform achieves profitability while remaining attractive to hosts.

#### Acceptance Criteria

1. THE Platform SHALL set the default platform commission rate to 30%
2. THE Platform SHALL allow administrators to modify the default platform commission rate through configuration
3. WHEN no host-specific commission rate is set, THE Platform SHALL apply the default commission rate
4. THE Platform SHALL validate that the commission rate is within the acceptable range (0-70%) before applying
5. THE Platform SHALL log all changes to the default commission rate with timestamp and administrator ID

### Requirement 3: Host Performance Tier System

**User Story:** As a platform operator, I want to implement a performance-based tier system, so that high-performing hosts receive better revenue shares and are incentivized to grow.

#### Acceptance Criteria

1. THE Platform SHALL support four host tiers: Bronze, Silver, Gold, and Diamond
2. WHEN a host is newly registered, THE Platform SHALL assign them to Bronze tier with 30% platform commission
3. THE Platform SHALL assign Silver tier (25% commission) to hosts earning 10,000+ diamonds per month
4. THE Platform SHALL assign Gold tier (20% commission) to hosts earning 50,000+ diamonds per month
5. THE Platform SHALL assign Diamond tier (15% commission) to hosts earning 100,000+ diamonds per month
6. THE Platform SHALL evaluate host tier eligibility monthly based on the trailing 30-day earnings
7. WHEN a host qualifies for a tier upgrade, THE Platform SHALL apply the new commission rate starting from the next gift transaction
8. WHEN a host's earnings drop below tier threshold for 2 consecutive months, THE Platform SHALL downgrade the tier
9. THE Platform SHALL send notifications to hosts when their tier changes
10. THE Platform SHALL display the current tier and next tier requirements in the host dashboard

### Requirement 4: Differential Pricing for App vs Web Purchases

**User Story:** As a platform operator, I want to implement different pricing for app store and web purchases, so that the platform can offset the 30% app store commission while incentivizing direct web purchases.

#### Acceptance Criteria

1. THE Platform SHALL maintain two separate coin package price lists: app_store_prices and web_prices
2. WHEN a user purchases coins through iOS or Android app, THE Platform SHALL charge app store prices that are 43% higher than web prices
3. WHEN a user purchases coins through the web interface, THE Platform SHALL charge the base web prices
4. THE Platform SHALL deliver the same number of coins regardless of purchase channel
5. THE Platform SHALL display a "Better deal on web" indicator in mobile app purchase screens
6. THE Platform SHALL validate the purchase channel before creating the payment session
7. THE Platform SHALL record the purchase channel (app_store_ios, app_store_android, web) in payment intent metadata
8. THE Platform SHALL ensure app store price increases comply with Apple and Google pricing tier guidelines

### Requirement 5: Web Purchase Bonus Incentive

**User Story:** As a viewer, I want to receive bonus coins when purchasing through the web, so that I am incentivized to use the lower-cost purchase channel.

#### Acceptance Criteria

1. WHEN a user purchases coins through the web interface, THE Platform SHALL calculate a bonus coin amount at 15% of the purchased coins
2. THE Platform SHALL credit both the base coin amount and bonus coins to the user's wallet in a single transaction
3. THE Platform SHALL display the total coins received (base + bonus) in the purchase confirmation
4. THE Platform SHALL clearly indicate "Web exclusive: +15% bonus coins" on web purchase screens
5. THE Platform SHALL record both base coins and bonus coins separately in transaction metadata for reporting
6. THE Platform SHALL exclude app store purchases from receiving bonus coins
7. WHEN displaying coin packages on web, THE Platform SHALL show both base coins and total coins with bonus

### Requirement 6: Coin Package Pricing Structure

**User Story:** As a platform operator, I want to define coin packages with appropriate pricing, so that revenue targets are achieved while providing value tiers to users.

#### Acceptance Criteria

1. THE Platform SHALL offer at least 5 coin packages: Basic (100 coins), Standard (500 coins), Premium (1200 coins), Mega (2500 coins), and Ultimate (5000 coins)
2. FOR web purchases, THE Platform SHALL price packages to achieve a minimum 8% net profit margin after payment fees (3%) and infrastructure costs
3. FOR app store purchases, THE Platform SHALL price packages at 43% premium to offset 30% app store commission and maintain equivalent profit margins
4. THE Platform SHALL support package-level pricing overrides for promotional campaigns
5. THE Platform SHALL validate that all package prices are positive numbers
6. THE Platform SHALL mark one package as "popular" for UI highlighting
7. THE Platform SHALL support multi-currency pricing (USD, SAR) with appropriate conversion rates

### Requirement 7: Dynamic Conversion Rate Management

**User Story:** As a platform operator, I want to manage the diamond-to-USD conversion rate for withdrawals, so that the platform can balance host satisfaction with revenue sustainability.

#### Acceptance Criteria

1. THE Platform SHALL maintain a configurable diamond-to-USD conversion rate (default: 100 diamonds = $1 USD)
2. THE Platform SHALL apply the current conversion rate when calculating withdrawal amounts
3. THE Platform SHALL allow administrators to modify the conversion rate through configuration
4. WHEN the conversion rate changes, THE Platform SHALL apply the new rate only to future withdrawals, not pending ones
5. THE Platform SHALL record the conversion rate used in each withdrawal request metadata
6. THE Platform SHALL validate that conversion rates are between 0.001 and 0.1 (1000:1 to 10:1 ratio)
7. THE Platform SHALL display the current conversion rate in the host withdrawal interface

### Requirement 8: Withdrawal Fee Structure

**User Story:** As a platform operator, I want to implement withdrawal fees that cover transaction costs, so that payouts remain financially viable for the platform.

#### Acceptance Criteria

1. THE Platform SHALL charge a withdrawal processing fee of 3% of the withdrawal amount (minimum $2, maximum $50)
2. WHEN a host requests a withdrawal, THE Platform SHALL calculate the gross amount, fee amount, and net payout amount
3. THE Platform SHALL deduct diamonds equivalent to the gross amount (including fee) from the host's wallet
4. THE Platform SHALL display the breakdown of gross, fee, and net amounts before withdrawal confirmation
5. THE Platform SHALL record the fee amount in the withdrawal request metadata
6. THE Platform SHALL support fee exemptions for Diamond tier hosts as a reward
7. WHEN a Diamond tier host requests withdrawal, THE Platform SHALL waive the withdrawal fee
8. THE Platform SHALL maintain minimum withdrawal threshold of 1000 diamonds to minimize processing costs

### Requirement 9: Revenue Tracking and Analytics

**User Story:** As a platform operator, I want comprehensive revenue tracking, so that I can monitor financial performance and make data-driven decisions.

#### Acceptance Criteria

1. THE Platform SHALL track daily, weekly, and monthly revenue across all sources (platform commission, withdrawal fees, payment processing margins)
2. THE Platform SHALL calculate and display key metrics: GMV, platform revenue, average commission rate, profit margin, and ARPU (Average Revenue Per User)
3. THE Platform SHALL track revenue by channel (app_store_ios, app_store_android, web) to measure channel effectiveness
4. THE Platform SHALL track host earnings by tier to evaluate tier system effectiveness
5. THE Platform SHALL generate monthly revenue reports showing breakdown by revenue source
6. THE Platform SHALL calculate infrastructure costs per transaction for profitability analysis
7. THE Platform SHALL provide admin dashboard showing real-time revenue metrics
8. THE Platform SHALL track conversion funnel metrics: package views, purchase initiations, successful payments, and abandoned payments

### Requirement 10: Transparent Host Revenue Sharing

**User Story:** As a host, I want clear visibility into how my earnings are calculated, so that I understand the revenue share and trust the platform.

#### Acceptance Criteria

1. WHEN a host receives a gift, THE Platform SHALL show a transaction breakdown displaying: gift value, platform commission, agent commission (if applicable), and net diamonds earned
2. THE Platform SHALL display the host's current tier and commission rate prominently in the host dashboard
3. THE Platform SHALL show tier progression status with earnings needed to reach the next tier
4. THE Platform SHALL provide a monthly earnings statement showing: total gifts received, total platform commission, total agent commission, and net diamonds earned
5. THE Platform SHALL display estimated USD value of diamond balance using the current conversion rate
6. THE Platform SHALL show historical commission rates applied to past transactions
7. THE Platform SHALL provide a commission calculator tool allowing hosts to estimate earnings for different gift values

### Requirement 11: Agent Commission Integration

**User Story:** As an agent, I want my commission to be calculated correctly after platform commission, so that the revenue share hierarchy is properly maintained.

#### Acceptance Criteria

1. WHEN a gift is sent to a host with an agent, THE Platform SHALL first deduct platform commission from diamond value
2. THE Platform SHALL then calculate agent commission as a percentage of the host's net earnings (after platform commission)
3. THE Platform SHALL credit the agent's wallet with the calculated commission in diamonds
4. THE Platform SHALL credit the remaining amount to the host's wallet
5. THE Platform SHALL record all three amounts (platform commission, agent commission, host earnings) in transaction metadata
6. THE Platform SHALL ensure agent commission rate is applied to net host earnings, not gross gift value
7. THE Platform SHALL validate that combined deductions (platform + agent) do not prevent host from earning at least 15% of original gift value

### Requirement 12: Payment Gateway Fee Management

**User Story:** As a platform operator, I want to track and manage payment gateway fees separately, so that true profit margins can be calculated accurately.

#### Acceptance Criteria

1. THE Platform SHALL record the payment gateway fee percentage in each payment intent: 3% for web (Stripe/PayPal), 30% for app stores
2. THE Platform SHALL calculate net payment received after gateway fees
3. THE Platform SHALL track cumulative gateway fees paid by payment channel (stripe, paypal, app_store_ios, app_store_android)
4. THE Platform SHALL include gateway fees in profitability calculations and reports
5. THE Platform SHALL display gateway fee impact in admin financial reports
6. WHEN evaluating pricing strategies, THE Platform SHALL factor in gateway fees to ensure target profit margins are achieved
7. THE Platform SHALL monitor gateway fee changes and alert administrators when fees are updated by providers

### Requirement 13: Promotional Pricing and Bonus Events

**User Story:** As a platform operator, I want to run promotional campaigns with special pricing or bonus coins, so that user engagement and revenue can be increased during strategic periods.

#### Acceptance Criteria

1. THE Platform SHALL support temporary promotional pricing that overrides standard package prices
2. THE Platform SHALL support bonus coin multipliers (e.g., 2x coins, 1.5x coins) for promotional periods
3. WHEN a promotion is active, THE Platform SHALL display the promotional value and savings amount
4. THE Platform SHALL allow administrators to schedule promotions with start and end timestamps
5. THE Platform SHALL automatically activate and deactivate promotions based on schedule
6. THE Platform SHALL support channel-specific promotions (e.g., web-only bonus, app-only discount)
7. THE Platform SHALL support tier-specific promotions (e.g., Bronze hosts get extra 5% bonus)
8. THE Platform SHALL track promotion effectiveness by measuring conversion rates and revenue during promotional periods
9. THE Platform SHALL prevent stacking of multiple promotions unless explicitly configured to allow it
10. THE Platform SHALL record the promotion code/identifier in transaction metadata for attribution

### Requirement 14: Financial Compliance and Audit Trail

**User Story:** As a platform operator, I want complete audit trails for all financial transactions, so that the platform maintains regulatory compliance and financial transparency.

#### Acceptance Criteria

1. THE Platform SHALL record immutable transaction records for all coin purchases, gift sends, commission deductions, and withdrawals
2. THE Platform SHALL include timestamps, user IDs, amounts, rates, and metadata in all financial transaction records
3. THE Platform SHALL maintain balance reconciliation checksums to detect any data corruption
4. THE Platform SHALL generate audit logs for all commission rate changes with administrator attribution
5. THE Platform SHALL support exporting financial transaction data in CSV format for external auditing
6. THE Platform SHALL implement daily balance verification jobs that reconcile wallet totals against transaction history
7. WHEN a balance discrepancy is detected, THE Platform SHALL alert administrators and flag affected accounts for review
8. THE Platform SHALL retain financial transaction records for a minimum of 7 years for compliance
9. THE Platform SHALL support generating tax-ready reports for hosts showing total earnings by fiscal period

### Requirement 15: Profit Margin Validation and Alerts

**User Story:** As a platform operator, I want automatic validation that pricing achieves target profit margins, so that the business remains financially sustainable.

#### Acceptance Criteria

1. THE Platform SHALL calculate expected profit margin for each coin package considering gateway fees and infrastructure costs
2. WHEN a package profit margin falls below 5%, THE Platform SHALL alert administrators
3. THE Platform SHALL validate that overall platform profit margin targets (5-10% of GMV) are achievable with current pricing
4. THE Platform SHALL monitor actual profit margins weekly and compare against targets
5. WHEN actual profit margins deviate from targets by more than 20%, THE Platform SHALL send alert notifications
6. THE Platform SHALL provide profit margin simulation tools for administrators to model pricing changes
7. THE Platform SHALL recommend pricing adjustments when infrastructure costs change significantly
8. THE Platform SHALL include currency exchange rate fluctuations in profit margin calculations for multi-currency support

## Cost Breakdown and Profitability Model

### Current Loss Scenario (100 diamonds = 100 coins = $1)
- User buys $100K worth of coins (100K in revenue)
- 60% via app stores ($60K): -$18K app store commission (30%)
- 40% via web ($40K): -$1.2K payment fees (3%)
- Infrastructure costs: -$6K (streaming CDN, servers, database)
- Withdrawal fees platform pays: -$2.5K
- **Total Platform Loss: -$27.7K on $100K GMV (-27.7%)**

### Target Sustainable Model (with 30% platform commission)
- User buys $100K worth of coins
- 40% via app stores at 43% premium ($57.2K actual revenue): -$17.16K app store fees (30%)
- 60% via web with 15% bonus ($42.8K actual revenue): -$1.28K payment fees (3%)
- **Net payment received: $61.76K**
- Infrastructure costs: -$6K
- Withdrawal fees platform pays: -$2K (hosts now pay 3% fee)
- Platform commission revenue: +$30K (30% of $100K GMV)
- **Total Platform Profit: $7.56K on $100K GMV (7.56% margin)**

This model achieves:
- ✅ Covers all operational costs
- ✅ 7.56% profit margin (within target 5-10%)
- ✅ Hosts earn 70% (better than TikTok/Twitch at 50%)
- ✅ Incentivizes web purchases with better pricing
- ✅ Sustainable and competitive

## Notes on Industry Comparison

**Competitor Commission Rates:**
- TikTok: 50% platform commission (hosts get 50%)
- Twitch: 50% platform commission (streamers get 50%)
- YouTube: 30% platform commission (creators get 70%)
- Facebook Gaming: 30% platform commission (streamers get 70%)

**Our Model:**
- Bronze: 30% platform commission (70% to host) - competitive with YouTube/Facebook
- Silver: 25% platform commission (75% to host) - better than all major platforms
- Gold: 20% platform commission (80% to host) - significantly better
- Diamond: 15% platform commission (85% to host) - industry-leading

This tiered approach allows us to be highly competitive while maintaining sustainability.