package com.billcrafter.customer;

import com.billcrafter.business.BusinessProfile;
import com.billcrafter.common.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "customers")
public class Customer extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "business_id", nullable = false)
    private BusinessProfile business;

    @Column(name = "name", length = 150, nullable = false)
    private String name;

    @Column(name = "email", length = 180)
    private String email;

    @Column(name = "phone", length = 30)
    private String phone;

    @Column(name = "gstin", length = 30)
    private String gstin;

    @Column(name = "state_code", length = 10)
    private String stateCode;

    @Column(name = "address_line1", length = 255)
    private String addressLine1;

    @Column(name = "address_line2", length = 255)
    private String addressLine2;

    @Column(name = "city", length = 100)
    private String city;

    @Column(name = "state", length = 100)
    private String state;

    @Column(name = "postal_code", length = 30)
    private String postalCode;

    @Column(name = "country", length = 100)
    @Builder.Default
    private String country = "India";

    @Column(name = "notes", columnDefinition = "TEXT")
    private String notes;

    @Column(name = "is_archived", nullable = false)
    @Builder.Default
    private boolean archived = false;
}
