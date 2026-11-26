package com.billcrafter.business;

import com.billcrafter.common.BaseEntity;
import com.billcrafter.user.User;
import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "business_profiles")
public class BusinessProfile extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "business_name", length = 150, nullable = false)
    private String businessName;

    @Column(name = "owner_name", length = 120, nullable = false)
    private String ownerName;

    @Column(name = "business_type", length = 50, nullable = false)
    @Builder.Default
    private String businessType = "INDIVIDUAL";

    @Column(name = "email", length = 180, nullable = false)
    private String email;

    @Column(name = "phone", length = 30, nullable = false)
    private String phone;

    @Column(name = "logo_url", length = 500)
    private String logoUrl;

    @Column(name = "gstin", length = 30)
    private String gstin;

    @Column(name = "website", length = 255)
    private String website;

    @Column(name = "address_line1", length = 255, nullable = false)
    private String addressLine1;

    @Column(name = "address_line2", length = 255)
    private String addressLine2;

    @Column(name = "city", length = 100, nullable = false)
    private String city;

    @Column(name = "state", length = 100, nullable = false)
    private String state;

    @Column(name = "postal_code", length = 30, nullable = false)
    private String postalCode;

    @Column(name = "country", length = 100, nullable = false)
    @Builder.Default
    private String country = "India";

    @Column(name = "is_archived", nullable = false)
    @Builder.Default
    private boolean archived = false;

    @OneToOne(mappedBy = "businessProfile", cascade = CascadeType.ALL, fetch = FetchType.LAZY, orphanRemoval = true)
    private BusinessSettings settings;
}
