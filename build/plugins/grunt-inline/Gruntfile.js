"use strict";

module.exports = function (grunt) {
  grunt.initConfig({
    inline: {
      dist: {
        src: ["test/dist/*.html"],
        dest: ["tmp/"],
      },
    },

    clean: {
      tests: ["tmp/"],
    },

    // Unit tests
    // nodeunit: {
    // 	tests: ['test/*_test.js']
    // }
  });

  grunt.loadTasks("tasks");

  grunt.loadNpmTasks("grunt-contrib-clean");
  //grunt.loadNpmTasks('grunt-contrib-nodeunit');

  // grunt.registerTask('test', ['clean', 'inline', 'nodeunit']);
  grunt.registerTask("test", ["clean", "inline"]);
  // By default, run all tests
  grunt.registerTask("default", ["test"]);
};
