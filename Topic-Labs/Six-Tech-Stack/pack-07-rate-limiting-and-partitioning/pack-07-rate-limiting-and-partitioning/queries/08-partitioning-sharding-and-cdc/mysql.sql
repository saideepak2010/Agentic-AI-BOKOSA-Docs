-- MySQL 8.0: Range partitioning by UNIX timestamp / year-month
CREATE TABLE orders_part (
    id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(12,2) NOT NULL,
    created_ym INT NOT NULL,
    PRIMARY KEY (id, created_ym)
) PARTITION BY RANGE (created_ym) (
    PARTITION p202612 VALUES LESS THAN (202701),
    PARTITION p_max VALUES LESS THAN MAXVALUE
);
