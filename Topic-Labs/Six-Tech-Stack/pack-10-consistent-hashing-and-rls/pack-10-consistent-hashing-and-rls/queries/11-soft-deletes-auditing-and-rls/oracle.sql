ALTER TABLE orders ADD (
    tenant_id NUMBER(19) DEFAULT 1 NOT NULL,
    deleted_at TIMESTAMP WITH TIME ZONE NULL
);

-- Oracle Virtual Private Database (VPD) policy attaches tenant predicate at parse time
BEGIN
    DBMS_RLS.ADD_POLICY(
        object_schema   => 'APP',
        object_name     => 'ORDERS',
        policy_name     => 'ORDERS_TENANT_POLICY',
        function_schema => 'APP',
        policy_function => 'FN_TENANT_PREDICATE',
        statement_types => 'SELECT, UPDATE, DELETE'
    );
END;
/
