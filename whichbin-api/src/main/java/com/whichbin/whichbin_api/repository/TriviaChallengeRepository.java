package com.whichbin.whichbin_api.repository;

import com.whichbin.whichbin_api.model.TriviaChallenge;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface TriviaChallengeRepository
        extends JpaRepository<TriviaChallenge, Long> {

    List<TriviaChallenge> findByActiveTrueOrderByIdAsc();

    @Query("""
            SELECT r FROM TriviaChallenge r
            WHERE (:includeInactive = true OR r.active = true)
              AND (:searchText = '' OR LOCATE(:searchText, LOWER(r.title)) > 0
                OR LOCATE(:searchText, LOWER(r.description)) > 0)
            """)
    Page<TriviaChallenge> search(@Param("includeInactive") boolean includeInactive, @Param("searchText") String searchText, Pageable pageable);
}
