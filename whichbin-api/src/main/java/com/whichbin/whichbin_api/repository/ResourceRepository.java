package com.whichbin.whichbin_api.repository;

import com.whichbin.whichbin_api.model.Resource;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface ResourceRepository extends JpaRepository<Resource, Long> {

    Optional<Resource> findByTitle(String title);
    @Query("""
            SELECT r FROM Resource r
            WHERE (:searchText = '' OR LOCATE(:searchText, LOWER(r.title)) > 0
                OR LOCATE(:searchText, LOWER(r.description)) > 0)
            """)
    Page<Resource> search(@Param("searchText") String searchText, Pageable pageable);
}
