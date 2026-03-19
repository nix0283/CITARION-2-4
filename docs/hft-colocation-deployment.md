# HFT Colocation Deployment Guide

## Overview

This guide provides comprehensive instructions for deploying CITARION HFT bots in a colocation environment for ultra-low latency trading.

---

## 1. Recommended Infrastructure

### AWS Deployment

| Configuration | Value | Purpose |
|---------------|-------|---------|
| **Region** | us-east-1 (N. Virginia) | Closest to major exchange matching engines |
| **Instance Type** | c5n.18xlarge | High network performance (100 Gbps) |
| **vCPUs** | 72 | Parallel order processing |
| **Memory** | 192 GB | Order book caching |
| **Placement Group** | Cluster | Low-latency network topology |
| **Enhanced Networking** | Enabled (ENA) | Reduced network overhead |

### Exchange Proximity

| Exchange | Recommended Region | Latency Target |
|----------|-------------------|----------------|
| **Binance** | aws-ap-northeast-1 (Tokyo) | < 5ms |
| **Bybit** | aws-ap-southeast-1 (Singapore) | < 5ms |
| **OKX** | aws-ap-east-1 (Hong Kong) | < 8ms |
| **Coinbase** | aws-us-east-1 (N. Virginia) | < 3ms |
| **Bitget** | aws-ap-southeast-1 (Singapore) | < 6ms |

---

## 2. Network Optimization

### TCP Tuning

```bash
# /etc/sysctl.conf additions for HFT
net.core.rmem_max = 134217728
net.core.wmem_max = 134217728
net.ipv4.tcp_rmem = 4096 87380 134217728
net.ipv4.tcp_wmem = 4096 65536 134217728
net.ipv4.tcp_congestion_control = bbr
net.core.netdev_max_backlog = 30000
net.ipv4.tcp_slow_start_after_idle = 0
net.ipv4.tcp_no_metrics_save = 1
net.ipv4.tcp_fastopen = 3
```

### Kernel Bypass (Optional)

For sub-microsecond latency, consider:
- **DPDK** (Data Plane Development Kit)
- **Solarflare OpenOnload**
- **ExaNIC**

### Network Card Configuration

```bash
# Enable hardware timestamping
ethtool -T eth0

# Increase ring buffer sizes
ethtool -G eth0 rx 4096 tx 4096

# Enable RSS (Receive Side Scaling)
ethtool -X eth0 equal 8

# Disable IRQ balancing for dedicated cores
echo 0 > /proc/irq/$(cat /proc/interrupts | grep eth0 | awk '{print $1}' | sed 's/://')/smp_affinity
```

---

## 3. System Configuration

### CPU Isolation

```bash
# /etc/default/grub
GRUB_CMDLINE_LINUX="isolcpus=1-63 nohz_full=1-63 rcu_nocbs=1-63"

# Update grub
sudo update-grub
```

### Process Priority

```bash
# Run HFT engine with real-time priority
sudo chrt -f 99 node dist/hft-engine.js

# Pin to specific CPU core
taskset -c 1 node dist/hft-engine.js
```

### Memory Locking

```bash
# /etc/security/limits.conf
* hard memlock unlimited
* soft memlock unlimited
```

---

## 4. Application Configuration

### HFT Engine Config

```typescript
// hft-config.ts
export const hftConfig = {
  // Latency targets
  targetLatency: {
    orderSubmission: 100, // microseconds
    orderbookProcessing: 50, // microseconds
    signalGeneration: 200, // microseconds
  },
  
  // WebSocket configuration
  websocket: {
    pingInterval: 1000, // ms
    pongTimeout: 5000, // ms
    reconnectDelay: 100, // ms
    maxReconnectAttempts: 10,
  },
  
  // Order management
  orders: {
    maxInflight: 100,
    timeoutMs: 500,
    retryAttempts: 3,
    batchSize: 10,
  },
  
  // Risk limits
  risk: {
    maxPositionSize: 10000, // USD
    maxOrdersPerSecond: 100,
    maxDailyLoss: 1000, // USD
    circuitBreakerThreshold: 0.1, // 10% loss
  },
  
  // Performance monitoring
  monitoring: {
    latencyHistogram: true,
    orderFlowLogging: true,
    prometheusMetrics: true,
    metricsPort: 9090,
  },
};
```

---

## 5. Latency Optimization Checklist

### Exchange API

- [ ] Use WebSocket for order submission (faster than REST)
- [ ] Enable FIX API if available (lowest latency)
- [ ] Pre-establish multiple connections for redundancy
- [ ] Use API endpoints closest to exchange matching engine

### Code Optimization

- [ ] Avoid garbage collection during trading hours
- [ ] Pre-allocate all objects and buffers
- [ ] Use object pooling for frequent allocations
- [ ] Disable debug logging in production
- [ ] Use NaN-safe arithmetic operations

### Data Structures

- [ ] Use arrays instead of objects for order book
- [ ] Pre-sort data to avoid runtime sorting
- [ ] Use fixed-size buffers where possible
- [ ] Cache frequently accessed data in CPU L1/L2 cache

---

## 6. Monitoring & Alerting

### Key Metrics

```yaml
# prometheus.yml
scrape_configs:
  - job_name: 'hft-engine'
    static_configs:
      - targets: ['localhost:9090']
    metrics_path: '/metrics'
```

### Grafana Dashboard Panels

1. **Latency Distribution**
   - Order submission latency (p50, p99, p99.9)
   - Order book processing latency
   - Signal generation latency

2. **Order Flow**
   - Orders per second
   - Fill rate
   - Rejection rate

3. **Position & PnL**
   - Current position size
   - Realized PnL
   - Unrealized PnL

4. **System Health**
   - CPU utilization per core
   - Memory usage
   - Network I/O

### Alert Rules

```yaml
groups:
  - name: hft-alerts
    rules:
      - alert: HighLatency
        expr: hft_order_latency_p99 > 5000
        for: 1m
        labels:
          severity: warning
        annotations:
          summary: "Order latency exceeds 5ms"

      - alert: OrderRejections
        expr: rate(hft_order_rejections[5m]) > 10
        for: 1m
        labels:
          severity: critical
        annotations:
          summary: "High order rejection rate"

      - alert: CircuitBreakerTriggered
        expr: hft_circuit_breaker_active == 1
        labels:
          severity: critical
        annotations:
          summary: "Circuit breaker triggered"
```

---

## 7. Security Considerations

### API Key Management

- Store API keys in AWS Secrets Manager or HashiCorp Vault
- Rotate keys regularly (monthly minimum)
- Use IP whitelisting on exchange
- Enable 2FA on all exchange accounts

### Network Security

- Use VPC endpoints for AWS services
- Enable VPC Flow Logs
- Configure Security Groups to allow only exchange IPs
- Use AWS PrivateLink for private connectivity

### Audit Logging

```typescript
// Log all order submissions
logger.info({
  type: 'ORDER_SUBMIT',
  orderId,
  symbol,
  side,
  price,
  quantity,
  latency: submitLatency,
  timestamp: Date.now(),
});
```

---

## 8. Disaster Recovery

### Failover Configuration

```yaml
failover:
  primary:
    region: us-east-1
    endpoint: hft-primary.citarion.internal
  
  secondary:
    region: eu-west-1
    endpoint: hft-secondary.citarion.internal
  
  healthCheck:
    interval: 1000 # ms
    timeout: 500 # ms
    unhealthyThreshold: 3
  
  switchOver:
    automatic: true
    confirmationRequired: false
```

### Backup Procedures

1. **Configuration Backup**: Daily snapshots to S3
2. **Trade Log Backup**: Real-time replication to DR site
3. **Database Backup**: Point-in-time recovery enabled

---

## 9. Performance Benchmarks

### Target Latency (End-to-End)

| Component | Target | Acceptable |
|-----------|--------|------------|
| WebSocket receive | < 50µs | < 100µs |
| Order book update | < 100µs | < 200µs |
| Signal generation | < 200µs | < 500µs |
| Order submission | < 100µs | < 200µs |
| **Total round-trip** | < 500µs | < 1ms |

### Load Testing

```bash
# Run load test
npm run load-test -- --rate 1000 --duration 60s

# Expected results
# - P99 latency < 1ms
# - No dropped messages
# - No memory leaks
```

---

## 10. Cost Estimation

### AWS Monthly Costs (Estimated)

| Resource | Configuration | Cost |
|----------|--------------|------|
| EC2 Instance | c5n.18xlarge | $4,000 |
| EBS Storage | 500 GB GP3 | $50 |
| Data Transfer | 10 TB | $900 |
| CloudWatch | Logs & Metrics | $100 |
| **Total** | | **~$5,050/month** |

### Cost Optimization Tips

1. Use Reserved Instances (up to 75% savings)
2. Use Spot Instances for non-critical workloads
3. Optimize data transfer with VPC endpoints
4. Use S3 Intelligent-Tiering for logs

---

## 11. Checklist: Pre-Production

- [ ] Colocation environment setup complete
- [ ] Network latency verified (< 5ms to exchange)
- [ ] TCP tuning applied and tested
- [ ] CPU isolation configured
- [ ] Monitoring dashboards deployed
- [ ] Alert rules configured and tested
- [ ] API keys secured in vault
- [ ] Failover tested
- [ ] Load testing passed
- [ ] Security audit completed
- [ ] Disaster recovery plan documented

---

## Support

For technical support with HFT deployment:
- **Email**: hft-support@citarion.io
- **Slack**: #hft-deployment
- **Documentation**: docs.citarion.io/hft

---

*Last Updated: January 2026*
*Version: 1.0*
