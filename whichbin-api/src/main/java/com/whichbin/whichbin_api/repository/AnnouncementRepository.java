package com.whichbin.whichbin_api.repository;

import com.whichbin.whichbin_api.model.Announcement;
import com.whichbin.whichbin_api.model.AnnouncementType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

@Repository
public interface AnnouncementRepository extends JpaRepository<Announcement, Long> {

    @Query("""
            SELECT a
            FROM Announcement a
            WHERE a.active = true
              AND a.startDate <= :now
              AND (a.endDate IS NULL OR a.endDate >= :now)
            ORDER BY a.startDate DESC
            """)
    List<Announcement> findCurrentAnnouncements(@Param("now") LocalDateTime now);

    @Query("""
            SELECT a
            FROM Announcement a
            WHERE a.active = true
              AND a.startDate <= :now
              AND (a.endDate IS NULL OR a.endDate >= :now)
              AND a.type = :type
            ORDER BY a.startDate DESC
            """)
    List<Announcement> findCurrentAnnouncementsByType(
            @Param("now") LocalDateTime now,
            @Param("type") AnnouncementType type
    );

    List<Announcement> findByTypeOrderByStartDateDesc(AnnouncementType type);

    @Query("""
            SELECT a FROM Announcement a
            WHERE (:includeAll = true OR (a.active = true AND a.startDate <= :now
              AND (a.endDate IS NULL OR a.endDate >= :now)))
              AND (:type IS NULL OR a.type = :type)
              AND (:searchText = '' OR LOCATE(:searchText, LOWER(a.title)) > 0
                OR LOCATE(:searchText, LOWER(a.message)) > 0)
            ORDER BY a.startDate DESC, a.id DESC
            """)
    Page<Announcement> search(
            @Param("includeAll") boolean includeAll,
            @Param("now") LocalDateTime now,
            @Param("type") AnnouncementType type,
            @Param("searchText") String searchText,
            Pageable pageable
    );

    boolean existsByTitle(String title);
}