
package com.whichbin.whichbin_api.service;

import com.whichbin.whichbin_api.dto.ResourceListItemResponse;
import com.whichbin.whichbin_api.model.Resource;
import com.whichbin.whichbin_api.repository.ResourceRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.Locale;
import java.util.Optional;

@Service
public class ResourceService {

    private final ResourceRepository resourceRepository;

    public ResourceService(ResourceRepository resourceRepository) {
        this.resourceRepository = resourceRepository;
    }

    public Page<Resource> searchResources(String searchText, Pageable pageable) {
        return resourceRepository.search(searchText.strip().toLowerCase(Locale.ROOT), pageable);
    }

    // Returns only the fields needed for the public resource list.
    public Page<ResourceListItemResponse> getPublicResourceList(
            String searchText,
            Pageable pageable) {

        return resourceRepository.searchPublic(searchText.strip().toLowerCase(Locale.ROOT), pageable)
                .map(resource -> new ResourceListItemResponse(
                        resource.getId(),
                        resource.getTitle(),
                        resource.getDescription(),
                        resource.getStyleType()
                ));
    }

    // Returns full resources for the admin page.
    public Page<Resource> getAllResources(Pageable pageable) {
        return resourceRepository.findAll(pageable);
    }

    public Optional<Resource> getResourceById(Long id) {
        return resourceRepository.findById(id);
    }

    public Resource createResource(Resource resource) {
        return resourceRepository.save(resource);
    }

    public Resource updateResource(Long id, Resource resource) {
        resource.setId(id);
        return resourceRepository.save(resource);
    }

    public void deleteResource(Long id) {
        resourceRepository.deleteById(id);
    }
}
