# Query Optimization

## Query Performance Analysis

### High-Priority Queries

#### Query 1: Get User Notifications
```sql
SELECT * FROM notifications 
WHERE user_id = ? 
ORDER BY created_at DESC 
LIMIT 50;
```

**Current Performance**: 
- Query time: [X]ms
- Rows examined: [X]
- Optimization: Add index on (user_id, created_at DESC)

#### Query 2: Get Unread Notifications Count
```sql
SELECT COUNT(*) FROM notifications 
WHERE user_id = ? AND status = 'unread';
```

**Optimization**: Add index on (user_id, status)

#### Query 3: Get User Preferences
```sql
SELECT * FROM notification_preferences 
WHERE user_id = ?;
```

**Optimization**: Consider caching in Redis for frequently accessed preferences

## Indexing Strategy

### Primary Indexes
- `notifications(user_id, created_at DESC)` - For timeline queries
- `notifications(user_id, status)` - For status-based queries
- `notification_channels(user_id, channel_type)` - For channel lookups
- `users(email)` - For user lookups

### Secondary Indexes
- `notifications(created_at)` - For time-based queries
- `notifications(type)` - For notification type filtering

## Query Execution Plans

### Slow Query Log
- Threshold: 1 second
- Review frequency: Daily
- Action: Optimize or add indexes

### Query Statistics
- Monitor query patterns
- Identify missing indexes
- Plan for query rewrites

## Caching Strategy

### Redis Caching
- User notification preferences (TTL: 24 hours)
- Recent notifications (TTL: 1 hour)
- Notification counts (TTL: 5 minutes)

### Cache Invalidation
- Invalidate on preference change
- Time-based expiration
- Event-based invalidation

## Partitioning Strategy

### Time-based Partitioning
```sql
PARTITION BY RANGE(YEAR(created_at)) (
    PARTITION p2024 VALUES LESS THAN (2025),
    PARTITION p2025 VALUES LESS THAN (2026)
);
```

## Query Optimization Techniques

1. Use EXPLAIN ANALYZE
2. Monitor slow query logs
3. Archive old data
4. Use query hints where necessary
5. Consider materialized views for complex queries

## Performance Targets

- Notification retrieval: < 100ms
- Preference lookup: < 50ms (cached)
- Notification creation: < 200ms
- Preference update: < 150ms
