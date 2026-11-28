package io.mytherion.project.rest

import io.mytherion.platform.logging.errorWith
import io.mytherion.platform.logging.infoWith
import io.mytherion.platform.logging.logger
import io.mytherion.project.dto.CreateProjectRequest
import io.mytherion.project.dto.ProjectResponse
import io.mytherion.project.dto.UpdateProjectRequest
import io.mytherion.project.service.ProjectService
import io.mytherion.common.web.MAX_PAGE_SIZE
import jakarta.validation.Valid
import jakarta.validation.constraints.Max
import jakarta.validation.constraints.Min
import org.springframework.data.domain.Page
import org.springframework.http.HttpStatus
import org.springframework.web.bind.annotation.*
import java.util.UUID

@RestController
@RequestMapping("/api/projects")
class ProjectController(private val projectService: ProjectService) {
    private val logger = logger()

    @GetMapping
    fun listProjects(
        @RequestParam(defaultValue = "0") @Min(0) page: Int,
        @RequestParam(defaultValue = "20") @Min(1) @Max(MAX_PAGE_SIZE) size: Int,
        @RequestParam(required = false) search: String?,
        @RequestParam(required = false) genre: String?,
        @RequestParam(defaultValue = "createdAt") sortBy: String,
        @RequestParam(defaultValue = "desc") sortDir: String
    ): Page<ProjectResponse> {
        logger.infoWith("List projects request", "page" to page, "size" to size, "search" to search, "genre" to genre, "sortBy" to sortBy, "sortDir" to sortDir)
        return try {
            projectService.listProjectsForCurrentUser(page, size, search, genre, sortBy, sortDir)
        } catch (e: Exception) {
            logger.errorWith(
                "Failed to list projects",
                e,
                "page" to page,
                "size" to size,
                "sortBy" to sortBy,
                "sortDir" to sortDir
            )
            throw e
        }
    }

    /** Distinct genres of the current user's projects, sorted. Literal path, so it wins over `/{id}`. */
    @GetMapping("/genres")
    fun listGenres(): List<String> = projectService.listGenresForCurrentUser()

    @GetMapping("/{id}")
    fun getProjectById(@PathVariable id: UUID): ProjectResponse {
        logger.infoWith("Get project request", "projectId" to id)
        return try {
            projectService.getProjectById(id)
        } catch (e: Exception) {
            logger.errorWith("Failed to get project", e, "projectId" to id)
            throw e
        }
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    fun createProject(@RequestBody @Valid request: CreateProjectRequest): ProjectResponse {
        logger.infoWith("Create project request", "name" to request.name)
        return try {
            projectService.createProject(request)
        } catch (e: Exception) {
            logger.errorWith("Failed to create project", e, "name" to request.name)
            throw e
        }
    }

    @PutMapping("/{id}")
    fun updateProject(
        @PathVariable id: UUID,
        @RequestBody @Valid request: UpdateProjectRequest
    ): ProjectResponse {
        logger.infoWith("Update project request", "projectId" to id)
        return try {
            projectService.updateProject(id, request)
        } catch (e: Exception) {
            logger.errorWith("Failed to update project", e, "projectId" to id)
            throw e
        }
    }

    @GetMapping("/{id}/stats")
    fun getProjectStats(@PathVariable id: UUID): io.mytherion.project.dto.ProjectStatsDTO {
        logger.infoWith("Get project stats request", "projectId" to id)
        return try {
            projectService.getProjectStats(id)
        } catch (e: Exception) {
            logger.errorWith("Failed to get project stats", e, "projectId" to id)
            throw e
        }
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    fun deleteProject(@PathVariable id: UUID) {
        logger.infoWith("Delete project request", "projectId" to id)
        try {
            projectService.deleteProject(id)
        } catch (e: Exception) {
            logger.errorWith("Failed to delete project", e, "projectId" to id)
            throw e
        }
    }
}
