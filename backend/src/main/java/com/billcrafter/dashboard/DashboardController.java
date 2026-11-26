package com.billcrafter.dashboard;

import com.billcrafter.common.ApiResponse;
import com.billcrafter.dashboard.dto.DashboardResponse;
import com.billcrafter.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/businesses/{businessId}/dashboard")
@RequiredArgsConstructor
@Tag(name = "Dashboard", description = "Endpoints for business intelligence, overview metrics, and recent invoice activities")
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping
    @Operation(summary = "Get aggregated real metrics and recent activities for the business dashboard")
    public ResponseEntity<ApiResponse<DashboardResponse>> getDashboard(
            @PathVariable String businessId,
            @AuthenticationPrincipal UserPrincipal principal) {
        DashboardResponse response = dashboardService.getDashboardMetrics(businessId, principal.getId());
        return ResponseEntity.ok(ApiResponse.success(response));
    }
}
